package gr.epidomata.guide;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.view.View;
import android.widget.RemoteViews;

import androidx.browser.customtabs.CustomTabColorSchemeParams;
import androidx.browser.customtabs.CustomTabsClient;
import androidx.browser.customtabs.CustomTabsIntent;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;

/**
 * Opens an official page inside the app, with buttons at the bottom that copy the visitor's own details.
 * The page is a Custom Tab, drawn by the phone's browser: the app cannot see what is typed there.
 */
final class OfficialPage {
    static final String VALUES = "values", LABELS = "labels", COPIED = "copied";
    static final int[] BUTTONS = {R.id.c0, R.id.c1, R.id.c2, R.id.c3, R.id.c4};
    private static final int CODE = 7;

    private OfficialPage() { }

    static void open(Activity a, String url, String json) {
        Uri u = Uri.parse(url);
        if (!"https".equals(u.getScheme())) return;
        CustomTabsIntent.Builder b = new CustomTabsIntent.Builder()
                .setShowTitle(true)
                .setShareState(CustomTabsIntent.SHARE_STATE_OFF)
                .setDefaultColorSchemeParams(new CustomTabColorSchemeParams.Builder()
                        .setToolbarColor(a.getColor(R.color.brand))
                        .setSecondaryToolbarColor(a.getColor(R.color.teal)).build());
        try {
            JSONObject in = new JSONObject(json);
            JSONArray vs = in.getJSONArray("values");
            if (vs.length() > 0) {
                RemoteViews bar = new RemoteViews(a.getPackageName(), R.layout.copybar);
                ArrayList<String> values = new ArrayList<>(), labels = new ArrayList<>();
                for (int i = 0; i < BUTTONS.length; i++) {
                    if (i >= vs.length()) { bar.setViewVisibility(BUTTONS[i], View.GONE); continue; }
                    JSONObject o = vs.getJSONObject(i);
                    labels.add(o.getString("l"));
                    values.add(o.getString("v"));
                    bar.setTextViewText(BUTTONS[i], o.getString("l"));
                }
                // Held by the system until the visitor comes back to the app, see forget().
                Intent i = new Intent(a, CopyReceiver.class)
                        .addFlags(Intent.FLAG_RECEIVER_FOREGROUND) // someone is waiting: do not queue it behind background work
                        .putStringArrayListExtra(VALUES, values)
                        .putStringArrayListExtra(LABELS, labels)
                        .putExtra(COPIED, in.optString("copied"));
                b.setSecondaryToolbarViews(bar, BUTTONS, PendingIntent.getBroadcast(a, CODE, i, PendingIntent.FLAG_UPDATE_CURRENT | MUTABLE));
            }
        } catch (JSONException ignored) { /* the page still opens, without the buttons */ }
        CustomTabsIntent tab = b.build();
        String browser = CustomTabsClient.getPackageName(a, null);
        if (browser != null) tab.intent.setPackage(browser);
        try {
            tab.launchUrl(a, u);
        } catch (Exception e) {
            try { a.startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
        }
    }

    // The browser adds which button was pressed.
    private static final int MUTABLE = Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0;

    /** The visitor is back in the app: drop the details held for the buttons, also if the app was closed in between. */
    static void forget(Activity a) {
        PendingIntent held = PendingIntent.getBroadcast(a, CODE, new Intent(a, CopyReceiver.class), PendingIntent.FLAG_NO_CREATE | MUTABLE);
        if (held != null) held.cancel();
    }
}
