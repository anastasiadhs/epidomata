package gr.epidomata.guide;

import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ClipDescription;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.PersistableBundle;
import android.widget.Toast;

import androidx.browser.customtabs.CustomTabsIntent;

import java.util.ArrayList;

/** A copy button on an official page was pressed. */
public class CopyReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        int id = i.getIntExtra(CustomTabsIntent.EXTRA_REMOTEVIEWS_CLICKED_ID, 0);
        ArrayList<String> values = i.getStringArrayListExtra(OfficialPage.VALUES), labels = i.getStringArrayListExtra(OfficialPage.LABELS);
        if (values == null || labels == null) return;
        for (int n = 0; n < values.size() && n < OfficialPage.BUTTONS.length; n++) {
            if (OfficialPage.BUTTONS[n] != id) continue;
            ClipData d = ClipData.newPlainText(labels.get(n), values.get(n));
            if (Build.VERSION.SDK_INT >= 33) { // the phone hides it in its own "copied" preview
                PersistableBundle x = new PersistableBundle();
                x.putBoolean(ClipDescription.EXTRA_IS_SENSITIVE, true);
                d.getDescription().setExtras(x);
            }
            ((ClipboardManager) c.getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(d);
            if (BuildConfig.DEBUG) android.util.Log.i("EPID", "copied " + labels.get(n)); // for tests/app.js
            Toast.makeText(c, labels.get(n) + ": " + i.getStringExtra(OfficialPage.COPIED), Toast.LENGTH_SHORT).show();
            return;
        }
    }
}
