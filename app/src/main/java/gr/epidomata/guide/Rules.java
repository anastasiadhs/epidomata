package gr.epidomata.guide;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/** Pure rules (no Android classes) that decide which reminders are due today. */
final class Rules {
    static final class Event {
        String benefit, type, titleEl, titleEn;
        LocalDate date;
        boolean expected, core;
        String key() { return type + "|" + benefit + "|" + date; }
    }

    static final class Note {
        final String kind;      // today, tomorrow, days5, open, closed
        final long days;
        final Event event;
        final String[] mark;    // keys to record as sent
        Note(String kind, long days, Event event, String... mark) {
            this.kind = kind; this.days = days; this.event = event; this.mark = mark;
        }
    }

    /** For an application that must be repeated on `day`: "early" in the two weeks before, "now" from the day itself, null otherwise. */
    static String renewal(LocalDate day, LocalDate today) {
        long until = ChronoUnit.DAYS.between(today, day);
        return until > 14 || until < -14 ? null : until > 0 ? "early" : "now";
    }

    /** eligible == null means "no answers yet": remind about everything. */
    static List<Note> due(List<Event> events, Set<String> eligible, Set<String> seen, LocalDate today) {
        List<Note> out = new ArrayList<>();
        for (Event e : events) {
            if (e.core && eligible != null && !eligible.contains(e.benefit)) continue;
            String k = e.key();
            long until = ChronoUnit.DAYS.between(today, e.date);
            switch (e.type) {
                case "deadline":
                    if (until < 0) break;
                    if (until <= 1) {
                        if (!seen.contains("dl1|" + k))
                            out.add(new Note(until == 0 ? "today" : "tomorrow", until, e, "dl1|" + k, "dl5|" + k));
                    } else if (until <= 5 && !seen.contains("dl5|" + k)) {
                        out.add(new Note("days5", until, e, "dl5|" + k));
                    }
                    break;
                case "opens":
                    if (until <= 0 && until >= -7 && !seen.contains("open|" + k))
                        out.add(new Note("open", 0, e, "open|" + k));
                    break;
                case "closed":
                    if (until <= 0 && until >= -3 && !seen.contains("closed|" + k))
                        out.add(new Note("closed", 0, e, "closed|" + k));
                    break;
                default:
            }
        }
        return out;
    }
}
