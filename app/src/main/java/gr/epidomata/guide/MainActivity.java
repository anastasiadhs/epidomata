package gr.epidomata.guide;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import android.Manifest;
import android.content.SharedPreferences;
import android.os.Build;
import android.webkit.JavascriptInterface;

import androidx.webkit.WebViewAssetLoader;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.ExistingWorkPolicy;
import androidx.work.OneTimeWorkRequest;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;

import java.util.concurrent.TimeUnit;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    /** Live copy, refreshed daily. The bundled copy is used when it cannot be reached. */
    private static final String LIVE_HOST = "anastasiadhs.github.io";
    private static final String LIVE = "https://" + LIVE_HOST + "/epidomata/";
    private static final String BUNDLED = "https://" + HOST + "/assets/index.html";
    /** Extra of a reminder: the part of the page to open, for example "apply-rent". */
    static final String GO = "go";
    private WebView web;
    private String next = ""; // where a tapped reminder leads, until the page is there to go
    private boolean ready;

    /** "#apply-rent", or nothing. Only letters, digits and dashes are accepted: other apps can start this screen too. */
    private static String place(Intent i) {
        String g = i == null ? null : i.getStringExtra(GO);
        return g != null && g.matches("[a-z0-9-]{1,40}") ? "#" + g : "";
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true); // test builds only
        Papers.clean(this);
        if (isTaskRoot()) OfficialPage.forget(this);
        web = new WebView(this);
        setContentView(web);
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        }
        scheduleChecks();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                ready = true;
                go();
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, android.webkit.WebResourceError error) {
                fallback(view, request);
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse response) {
                fallback(view, request);
            }

            private void fallback(WebView view, WebResourceRequest request) {
                if (request.isForMainFrame() && !HOST.equals(request.getUrl().getHost())) view.loadUrl(BUNDLED + place(getIntent()));
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) return false;
                // The live site may move to its own domain; follow the server's redirect inside the app.
                if (request.isRedirect() && request.isForMainFrame()) return false;
                if (LIVE_HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/epidomata/")) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception ignored) { }
                return true;
            }
        });

        // Test builds can open the pages inside the app file, to try changes that are not online yet.
        open((BuildConfig.DEBUG && getIntent().getBooleanExtra("bundled", false) ? BUNDLED : LIVE) + place(getIntent()), savedInstanceState);
    }

    /**
     * Loads the page, or brings back the last one, once the screen has its size. A page that is ready sooner, like the one
     * inside the app, can get a size of 0 and stay white.
     */
    private void open(final String url, final Bundle saved) {
        web.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int r, int b, int ol, int ot, int or, int ob) {
                if (r - l <= 0 || b - t <= 0) return;
                web.removeOnLayoutChangeListener(this);
                web.post(() -> { if (saved == null || web.restoreState(saved) == null) web.loadUrl(url); });
            }
        });
    }

    private void scheduleChecks() {
        WorkManager wm = WorkManager.getInstance(this);
        wm.enqueueUniquePeriodicWork("feed", ExistingPeriodicWorkPolicy.KEEP,
                new PeriodicWorkRequest.Builder(FeedWorker.class, 12, TimeUnit.HOURS).build());
        wm.enqueueUniqueWork("feed-now", ExistingWorkPolicy.REPLACE, OneTimeWorkRequest.from(FeedWorker.class));
    }

    /** Called from the page (app.js) so reminders cover only the benefits that fit this person. */
    private class Bridge {
        /** Lets the page say when a newer version is out (DATA.apk.v in web/data.js). */
        @JavascriptInterface
        public int version() { return BuildConfig.VERSION_CODE; }

        /** Opens an official page inside the app, with buttons that copy the visitor's details. */
        @JavascriptInterface
        public void official(final String url, final String json) {
            runOnUiThread(() -> OfficialPage.open(MainActivity.this, url, json));
        }

        /** how: save, print or share. */
        @JavascriptInterface
        public void paper(final String name, final String base64, final String how) {
            runOnUiThread(() -> Papers.handle(MainActivity.this, name, base64, how));
        }

        @JavascriptInterface
        public void save(String json) {
            try {
                org.json.JSONObject in = new org.json.JSONObject(json);
                SharedPreferences sp = getSharedPreferences(FeedWorker.PREFS, MODE_PRIVATE);
                String old = sp.getString("state", null);
                org.json.JSONObject st = old == null ? new org.json.JSONObject() : new org.json.JSONObject(old);
                if (in.has("lang")) st.put("lang", in.getString("lang"));
                if (in.optJSONArray("eligible") != null) st.put("eligible", in.getJSONArray("eligible"));
                else if (in.has("eligible") && in.isNull("eligible")) st.remove("eligible");
                if (in.optJSONArray("follow") != null) st.put("follow", in.getJSONArray("follow"));
                sp.edit().putString("state", st.toString()).apply();
            } catch (Exception ignored) { }
        }
    }

    /** A reminder was tapped and the app was already there, open or put aside by the phone. */
    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        next = place(i);
        go();
    }

    /** Only the part after # changes, so nothing typed is lost. If the page is still coming back, this waits for it. */
    private void go() {
        if (!ready || next.isEmpty()) return;
        web.evaluateJavascript("location.hash='" + next.substring(1) + "'", null);
        next = "";
    }

    /** Back after another screen covered this one. onResume would be too early: it can also run while that screen is still opening. */
    @Override
    protected void onRestart() {
        super.onRestart();
        OfficialPage.forget(this);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
