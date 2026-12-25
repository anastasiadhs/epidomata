package gr.epidomata.guide;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.app.Notification;
import android.service.notification.StatusBarNotification;

import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** Runs about twice a day: loads the feed, then shows reminders that are due. */
public class FeedWorker extends Worker {
    static final String PREFS = "notif";
    private static final String CHANNEL = "benefits", GROUP = "reminders";
    private static final int ALL = 1; // number of the notification that stands for several reminders

    public FeedWorker(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    @NonNull
    @Override
    public Result doWork() {
        Context c = getApplicationContext();
        try {
            JSONObject feed = new JSONObject(loadFeed(c));
            process(c, feed);
            return Result.success();
        } catch (Exception e) {
            return Result.retry();
        }
    }

    private static String loadFeed(Context c) throws Exception {
        File cache = new File(c.getFilesDir(), "feed_cache.json");
        String url = c.getString(R.string.feed_url).trim();
        if (!url.isEmpty()) {
            try {
                String body = read(open(url));
                new JSONObject(body); // must parse
                try (FileOutputStream o = new FileOutputStream(cache)) { o.write(body.getBytes("UTF-8")); }
                return body;
            } catch (Exception ignored) { /* offline or bad feed: fall back */ }
        }
        if (cache.exists()) {
            try (java.io.FileInputStream in = new java.io.FileInputStream(cache)) { return read(in); }
        }
        return read(c.getAssets().open("feed.json"));
    }

    private static InputStream open(String u) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(u).openConnection();
        h.setConnectTimeout(10000);
        h.setReadTimeout(10000);
        if (h.getResponseCode() != 200) throw new Exception("http " + h.getResponseCode());
        return h.getInputStream();
    }

    private static String read(InputStream in) throws Exception {
        try (InputStream i = in; ByteArrayOutputStream o = new ByteArrayOutputStream()) {
            byte[] b = new byte[4096];
            int n;
            while ((n = i.read(b)) > 0) o.write(b, 0, n);
            return o.toString("UTF-8");
        }
    }

    private static void process(Context c, JSONObject feed) throws Exception {
        SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String lang = "el";
        Set<String> eligible = null;
        JSONArray follow = null;
        String state = sp.getString("state", null);
        if (state != null) {
            JSONObject st = new JSONObject(state);
            lang = "en".equals(st.optString("lang")) ? "en" : "el";
            follow = st.optJSONArray("follow");
            JSONArray el = st.optJSONArray("eligible");
            if (el != null) {
                eligible = new HashSet<>();
                for (int i = 0; i < el.length(); i++) eligible.add(el.getString(i));
            }
        }
        boolean en = "en".equals(lang);
        Set<String> seen = new HashSet<>(sp.getStringSet("seen", new HashSet<String>()));
        boolean first = !sp.getBoolean("init", false);
        List<Notice> notices = new ArrayList<>();

        // Benefits that are new to this device
        JSONArray bs = feed.getJSONArray("benefits");
        Set<String> core = new HashSet<>();
        java.util.Map<String, String> names = new java.util.HashMap<>();
        for (int i = 0; i < bs.length(); i++) {
            JSONObject b = bs.getJSONObject(i);
            String id = b.getString("id");
            names.put(id, b.getJSONObject("name").getString(lang));
            if (b.optBoolean("core")) core.add(id);
            String key = "added|" + id;
            if (seen.contains(key)) continue;
            seen.add(key);
            if (!first && !b.optBoolean("core")) {
                JSONObject nm = b.getJSONObject("name");
                notices.add(new Notice("benefit-" + id, key, en ? "New benefit: " + nm.getString("en") : "Νέο επίδομα: " + nm.getString("el"),
                        en ? "Open the app or the website to see if you qualify." : "Ανοίξτε την εφαρμογή ή τον ιστότοπο για να δείτε αν το δικαιούστε."));
            }
        }

        // Dated events
        JSONArray evs = feed.getJSONArray("events");
        List<Rules.Event> events = new ArrayList<>();
        for (int i = 0; i < evs.length(); i++) {
            JSONObject o = evs.getJSONObject(i);
            Rules.Event e = new Rules.Event();
            e.benefit = o.getString("benefit");
            e.type = o.getString("type");
            e.date = LocalDate.parse(o.getString("date"));
            e.expected = o.optBoolean("expected");
            e.core = core.contains(e.benefit);
            e.titleEl = o.getJSONObject("title").getString("el");
            e.titleEn = o.getJSONObject("title").getString("en");
            events.add(e);
        }
        for (Rules.Note n : Rules.due(events, eligible, seen, LocalDate.now())) {
            Rules.Event e = n.event;
            String title = en ? e.titleEn : e.titleEl;
            String text;
            switch (n.kind) {
                case "today": text = en ? "Last day. Apply today." : "Τελευταία μέρα. Κάντε αίτηση σήμερα."; break;
                case "tomorrow": text = en ? "Only 1 day left." : "Απομένει 1 ημέρα."; break;
                case "days5": text = en ? n.days + " days left." : "Απομένουν " + n.days + " ημέρες."; break;
                case "open": text = e.expected
                        ? (en ? "It should be open now (expected date). Check the official site." : "Πρέπει να άνοιξε (αναμενόμενη ημερομηνία). Ελέγξτε το επίσημο site.")
                        : (en ? "Now open. You can apply." : "Άνοιξε. Μπορείτε να κάνετε αίτηση.");
                    break;
                default: text = en ? "This round has closed." : "Ο γύρος αυτός έκλεισε.";
            }
            notices.add(new Notice(("closed".equals(n.kind) ? "benefit-" : "apply-") + e.benefit, n.mark[0], title, text, n.mark));
        }

        // The visitor's own applications: ask about the decision, and remind when a new application is needed.
        for (int i = 0; follow != null && i < follow.length(); i++) {
            JSONObject f = follow.getJSONObject(i);
            String id = f.getString("id"), kind = f.getString("kind"), day = f.getString("day");
            String step = Rules.follow(kind, LocalDate.parse(day), LocalDate.now()), key = kind + "|" + step + "|" + id + "|" + day;
            if (step == null || !names.containsKey(id) || seen.contains(key)) continue;
            if ("check".equals(kind)) notices.add(new Notice("apply-" + id + "-4", key, (en ? "Is there a decision? " : "Βγήκε απόφαση; ") + names.get(id),
                    en ? "Open the app to check the official page and note whether it was approved." : "Ανοίξτε την εφαρμογή για να δείτε την επίσημη σελίδα και να σημειώσετε αν εγκρίθηκε."));
            else notices.add(new Notice("apply-" + id, key, (en ? "Apply again: " : "Νέα αίτηση: ") + names.get(id),
                    en ? "The approval ends around " + nice(day) + ". Open the app to apply again." : "Η έγκριση τελειώνει περίπου στις " + nice(day) + ". Ανοίξτε την εφαρμογή για να κάνετε νέα αίτηση."));
        }

        for (Notice n : notices) for (String m : n.mark) seen.add(m);
        show(c, notices, en);
        sp.edit().putStringSet("seen", seen).putBoolean("init", true).apply();
    }

    private static String nice(String iso) { return iso.substring(8) + "/" + iso.substring(5, 7) + "/" + iso.substring(0, 4); }

    private static final class Notice {
        final String go, title, text; // go: the part of the page that a tap opens
        final String[] mark;
        Notice(String go, String key, String title, String text, String... mark) {
            this.go = go; this.title = title; this.text = text; this.mark = mark.length == 0 ? new String[]{key} : mark;
        }
    }

    private static void show(Context c, List<Notice> notices, boolean en) {
        if (notices.isEmpty()) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel(CHANNEL, c.getString(R.string.channel_name), NotificationManager.IMPORTANCE_HIGH));
        Set<Integer> there = new HashSet<>();
        for (StatusBarNotification s : nm.getActiveNotifications()) if (s.getId() != ALL) there.add(s.getId());
        for (Notice n : notices) {
            int id = n.mark[0].hashCode();
            nm.notify(id, base(c, id, n.go).setContentTitle(n.title).setContentText(n.text).setStyle(new Notification.BigTextStyle().bigText(n.text)).build());
            there.add(id);
        }
        // Two or more: the phone shows them as one group. A tap on the group opens the page with all of them.
        if (there.size() > 1) nm.notify(ALL, base(c, ALL, "alerts").setGroupSummary(true).setGroupAlertBehavior(Notification.GROUP_ALERT_CHILDREN)
                .setContentTitle(en ? "Benefit reminders" : "Υπενθυμίσεις επιδομάτων").setContentText(en ? there.size() + " reminders" : there.size() + " υπενθυμίσεις").build());
    }

    private static Notification.Builder base(Context c, int id, String go) {
        // Its own number, so that each reminder keeps its own address.
        PendingIntent pi = PendingIntent.getActivity(c, id, new Intent(c, MainActivity.class).putExtra(MainActivity.GO, go), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.ic_notification).setContentIntent(pi).setAutoCancel(true).setGroup(GROUP);
    }
}
