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
        let at = { (y: Double) in self.safari.coordinate(withNormalizedOffset: CGVector(dx: 0.94, dy: y)) }
        for _ in 0..<16 {
            let keys = safari.keyboards.firstMatch, low = keys.exists ? keys.frame.minY - 75 : safari.frame.height - 120, y = e.frame.midY
            if y > 120 && y < low { break }
            if y >= low { at(0.45).press(forDuration: 0.05, thenDragTo: at(0.22)) } else { at(0.22).press(forDuration: 0.05, thenDragTo: at(0.45)) }
        }
        e.tap(); return true
    }
    /// Closes whatever the phone opened over the page.
    func dismiss() {
        for l in ["Κλείσιμο", "Close", "Άκυρο", "Ακύρωση", "Cancel", "Τέλος", "Done"] {
            let b = safari.buttons[l].firstMatch
            if b.exists && b.isHittable { b.tap(); sleep(2); return }
        }
        let c = { (y: Double) in self.safari.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: y)) }
        c(0.55).press(forDuration: 0.1, thenDragTo: c(0.99)); sleep(2)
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

        tap(button("Αποθήκευση"), "save"); sleep(6); shot("save"); print("TAPS menu: " + labels().prefix(900)); dismiss(); shot("after-save")
        say(text("Τα έγγραφά σας"), "the page is still there after saving")
        tap(button("Εκτύπωση"), "print"); sleep(6); shot("print"); dismiss(); dismiss(); shot("after-print")
        say(text("Τα έγγραφά σας"), "the page is still there after printing")

        tap(button("Συνέχεια"), "next"); sleep(2); say(text("Στην επίσημη σελίδα"), "the last step"); shot("submit")
        tap(button("Ναι, την υπέβαλα"), "submitted"); sleep(2); shot("noted")
        tap(button("Υπενθύμιση"), "calendar"); sleep(5); shot("calendar"); print("TAPS calendar: " + labels().prefix(700)); dismiss(); shot("after-calendar")
        say(text("Στην επίσημη σελίδα"), "the page is still there after the calendar")
        tap(button("Άνοιγμα της αίτησης"), "official form"); sleep(12); shot("official"); print("TAPS official: " + labels().prefix(400))
    }

    func testAssistant() {
        safari.launch(); sleep(8); open("home")
        tap(button("Βοηθός"), "assistant"); sleep(2); shot("assistant")
        let i = field("Γράψτε"); if tap(i, "assistant box") { sleep(2); shot("assistant-keyboard"); i.typeText("έχω 2 παιδιά και νοικιάζω"); shot("assistant-typed") }
        tap(web.buttons.matching(NSPredicate(format: "label IN %@", ["Ρωτήστε", "Αποστολή"])).firstMatch, "send"); sleep(2); shot("assistant-answer")
        say(text("2 παιδιά"), "the assistant answers")
    }
}
