import XCTest

/// Real taps and typing in Safari on a simulated iPhone, in Greek. The pictures go to /tmp/ios-out. Started by "node tests/iphone.js taps".
final class Taps: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    lazy var web = safari.webViews.firstMatch

    func shot(_ name: String) { try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "/tmp/ios-out/t-\(name).png")) }
    func say(_ ok: Bool, _ text: String) { print((ok ? "TAPS ok   " : "TAPS FAIL ") + text) }
    func open(_ hash: String) { XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/#" + hash)!); sleep(10) }
    func button(_ start: String) -> XCUIElement { web.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", start)).firstMatch }
    func field(_ label: String) -> XCUIElement { web.textFields.matching(NSPredicate(format: "label BEGINSWITH %@", label)).firstMatch }
    func text(_ part: String) -> Bool { web.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", part)).firstMatch.waitForExistence(timeout: 6) }

    /// Brings the element into the part of the page that is not covered by the keyboard or the address bar, as a person would, and taps it.
    @discardableResult func tap(_ e: XCUIElement, _ name: String) -> Bool {
        guard e.waitForExistence(timeout: 30) else { say(false, "not there: " + name); shot("missing-" + name); return false }
        for _ in 0..<16 {
            let keys = safari.keyboards.firstMatch, low = keys.exists ? keys.frame.minY - 75 : safari.frame.height - 120, y = e.frame.midY
            if y > 120 && y < low { break }
            if y >= low { at(0.45).press(forDuration: 0.05, thenDragTo: at(0.22)) } else { at(0.22).press(forDuration: 0.05, thenDragTo: at(0.45)) }
        }
        e.tap(); return true
    }
    func at(_ y: Double, x: Double = 0.94) -> XCUICoordinate { safari.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }

    /// Closes whatever the phone opened over the page.
    func dismiss() {
        for l in ["Κλείσιμο", "Close", "Άκυρο", "Ακύρωση", "Cancel", "Τέλος", "Done"] {
            let b = safari.buttons[l].firstMatch
            if b.exists && b.isHittable { b.tap(); sleep(2); return }
        }
        at(0.55, x: 0.5).press(forDuration: 0.1, thenDragTo: at(0.99, x: 0.5)); sleep(2)
    }
    /// Everything Safari shows, in one line.
    func labels() -> String {
        let all = safari.debugDescription, found = try! NSRegularExpression(pattern: "label: '([^']+)'").matches(in: all, range: NSRange(all.startIndex..., in: all))
        var out = [String]()
        for m in found { if let r = Range(m.range(at: 1), in: all), !out.contains(String(all[r])) { out.append(String(all[r])) } }
        return out.joined(separator: " | ")
    }

    func testApplication() {
        safari.launch(); sleep(8); open("apply-housing-2")
        for (label, value) in [("Επώνυμο", "Παπαδοπούλου"), ("Όνομα", "Μαρία"), ("ΑΦΜ", "012345670")] {
            let f = field(label); if tap(f, label) { sleep(2); f.typeText(value); shot(label == "ΑΦΜ" ? "numbers" : "typing") }
        }
        say(field("Επώνυμο").value as? String == "Παπαδοπούλου", "typing: \(field("Επώνυμο").value ?? "")")
        tap(button("Συνέχεια"), "next"); sleep(2); if !text("Τα έγγραφά σας") { tap(button("Συνέχεια"), "next") }
        say(text("Τα έγγραφά σας"), "on to the papers"); shot("papers")

        // The phone's own menu, and in it "Save to Files". tests/iphone.js then looks for the file on the phone.
        tap(button("Αποθήκευση"), "save"); sleep(7); shot("save"); print("TAPS menu: " + labels().prefix(900))
        let files = safari.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'Αρχεία' OR label CONTAINS 'Files'")).firstMatch
        if !files.waitForExistence(timeout: 5) || !files.isHittable { at(0.85).press(forDuration: 0.05, thenDragTo: at(0.3)); sleep(2); shot("save-more"); print("TAPS menu below: " + labels().prefix(900)) }
        if files.exists {
            say(true, "the phone's menu opens and has: " + files.label); files.tap(); sleep(7); shot("files")
            let save = safari.buttons.matching(NSPredicate(format: "label IN %@", ["Αποθήκευση", "Save"])).firstMatch
            if save.waitForExistence(timeout: 8) { save.tap(); sleep(5) } else { print("TAPS files: " + labels().prefix(700)); dismiss() }
            shot("after-files")
        } else { say(false, "no \"Files\" in the phone's menu"); dismiss() }
        shot("after-save")
        say(text("Τα έγγραφά σας"), "the page is still there after saving")
        tap(button("Εκτύπωση"), "print"); sleep(6); shot("print"); dismiss(); dismiss(); shot("after-print")
        say(text("Τα έγγραφά σας"), "the page is still there after printing")

        tap(button("Συνέχεια"), "next"); sleep(2); say(text("Στην επίσημη σελίδα"), "the last step"); shot("submit")
        tap(button("Ναι, την υπέβαλα"), "submitted"); sleep(2); shot("noted")
        tap(button("Υπενθύμιση"), "calendar"); sleep(5); shot("calendar"); print("TAPS calendar: " + labels().prefix(700)); dismiss(); shot("after-calendar")
        say(text("Στην επίσημη σελίδα"), "the page is still there after the calendar")
        tap(button("Άνοιγμα της αίτησης"), "official form"); sleep(12); shot("official"); print("TAPS official: " + labels().prefix(400))
    }

    /// Put on the home screen and opened from there, as an app.
    func testHomeScreen() {
        safari.launch(); sleep(8); open("home")
        let part = { (words: [String]) in self.safari.descendants(matching: .any).matching(NSPredicate(format: words.map { "label CONTAINS[c] '\($0)'" }.joined(separator: " OR "))).firstMatch }
        let bar = safari.buttons.matching(NSPredicate(format: "identifier CONTAINS 'Share' OR label CONTAINS[c] 'Κοινή χρήση' OR label CONTAINS[c] 'Κοινοποίηση' OR label == 'Share'")), share = bar.firstMatch
        if !share.exists || !share.isHittable { at(0.934, x: 0.855).tap(); sleep(3); shot("more"); print("TAPS more: " + labels().prefix(900)) } // from iOS 26 on it is behind the three dots
        if share.waitForExistence(timeout: 5) { share.tap(); sleep(5); shot("share"); print("TAPS share: " + labels().prefix(1200)) }
        var add = part(["Αφετηρ", "Home Screen"])
        if !add.exists || !add.isHittable { let more = part(["περισσότερ", "View More"]); if more.exists && more.isHittable { more.tap(); sleep(2) } else { at(0.85).press(forDuration: 0.05, thenDragTo: at(0.25)); sleep(2) }; shot("share-more"); print("TAPS share below: " + labels().prefix(1200)); add = part(["Αφετηρ", "Home Screen"]) }
        guard add.exists else { say(false, "\"Add to Home Screen\" not found"); return }
        add.tap(); sleep(6); shot("add"); print("TAPS add: " + labels().prefix(500))
        let yes = safari.buttons.matching(NSPredicate(format: "label IN %@", ["Προσθήκη", "Add"])).firstMatch; guard yes.waitForExistence(timeout: 8) else { say(false, "no Add button"); return }
        yes.tap(); sleep(5); shot("home-screen")
        let home = XCUIApplication(bundleIdentifier: "com.apple.springboard"), icon = home.icons.matching(NSPredicate(format: "label CONTAINS 'πιδ' OR label CONTAINS 'Οδηγός'")).firstMatch
        guard icon.waitForExistence(timeout: 10) else { say(false, "no icon on the home screen"); return }
        icon.tap(); sleep(10); shot("as-app"); say(true, "added to the home screen as: " + icon.label)
    }

    func testAssistant() {
        safari.launch(); sleep(8); open("home")
        tap(button("Βοηθός"), "assistant"); sleep(2); shot("assistant")
        let i = field("Γράψτε"); if tap(i, "assistant box") { sleep(2); shot("assistant-keyboard"); i.typeText("έχω 2 παιδιά και νοικιάζω"); shot("assistant-typed") }
        tap(web.buttons.matching(NSPredicate(format: "label IN %@", ["Ρωτήστε", "Αποστολή"])).firstMatch, "send"); sleep(2); shot("assistant-answer")
        say(text("2 παιδιά"), "the assistant answers")
    }
}
