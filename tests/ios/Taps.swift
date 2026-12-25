import XCTest

/// ONE-OFF for a slow machine: the save button on the papers page, and what "Add to Home Screen" is called.
final class Taps: XCTestCase {
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    func shot(_ name: String) { try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "/tmp/ios-out/t-\(name).png")) }
    func at(_ y: Double, x: Double = 0.94) -> XCUICoordinate { safari.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }
    func labels() -> String {
        let all = safari.debugDescription, found = try! NSRegularExpression(pattern: "(label|identifier): '([^']+)'").matches(in: all, range: NSRange(all.startIndex..., in: all))
        var out = [String]()
        for m in found { if let r = Range(m.range(at: 2), in: all), !out.contains(String(all[r])) { out.append(String(all[r])) } }
        return out.joined(separator: " | ")
    }
    func any(_ words: [String]) -> XCUIElement { safari.descendants(matching: .any).matching(NSPredicate(format: words.map { "label CONTAINS[c] '\($0)'" }.joined(separator: " OR "))).firstMatch }
    func show(_ e: XCUIElement) { for _ in 0..<14 { let y = e.frame.midY; if y > 120 && y < safari.frame.height - 150 { return }; if y >= safari.frame.height - 150 { at(0.6).press(forDuration: 0.05, thenDragTo: at(0.3)) } else { at(0.3).press(forDuration: 0.05, thenDragTo: at(0.6)) } } }

    func testASave() {
        safari.launch(); sleep(15); XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/#apply-housing-3")!)
        let save = safari.webViews.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Αποθήκευση'")).firstMatch
        guard save.waitForExistence(timeout: 150) else { print("TAPS FAIL no save button"); shot("a0"); print("TAPS " + labels().prefix(600)); return }
        print("TAPS ok   the button says: " + save.label); show(save); sleep(2); shot("a1-button"); save.tap()
        let files = any(["Αρχεία", "Files"]); let there = files.waitForExistence(timeout: 90); shot("a2-menu"); print("TAPS menu: " + labels().prefix(2500))
        guard there else { print("TAPS FAIL the menu has no Files"); return }
        print("TAPS ok   the menu opens and has: " + files.label)
        if !files.isHittable { at(0.85, x: 0.5).press(forDuration: 0.05, thenDragTo: at(0.35, x: 0.5)); sleep(4) }
        files.tap(); let ok = safari.buttons.matching(NSPredicate(format: "label IN %@", ["Αποθήκευση", "Save"])).firstMatch
        guard ok.waitForExistence(timeout: 90) else { print("TAPS FAIL no Save"); shot("a3-files"); print("TAPS files: " + labels().prefix(1500)); return }
        shot("a3-files"); ok.tap(); sleep(15); shot("a4-saved")
        print((safari.webViews.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Αποθήκευση'")).firstMatch.waitForExistence(timeout: 60) ? "TAPS ok   " : "TAPS FAIL ") + "back on the same page")
    }

    func testBHome() {
        safari.launch(); sleep(15); XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/#home")!); sleep(40)
        var share = safari.buttons.matching(NSPredicate(format: "identifier CONTAINS 'Share' OR label CONTAINS[c] 'Κοινή χρήση' OR label CONTAINS[c] 'Κοινοποίηση' OR label == 'Share'")).firstMatch
        if !share.exists || !share.isHittable { print("TAPS bar: " + labels().suffix(700)); at(0.934, x: 0.855).tap(); sleep(8); shot("b1-more"); print("TAPS more: " + labels().suffix(1500)); share = any(["Κοινή χρήση", "Κοινοποίηση", "Share"]) }
        guard share.waitForExistence(timeout: 30) else { print("TAPS FAIL no share"); return }
        print("TAPS share is called: " + share.label); share.tap(); sleep(15); shot("b2-share"); at(0.85, x: 0.5).press(forDuration: 0.05, thenDragTo: at(0.25, x: 0.5)); sleep(6); shot("b3-share"); print("TAPS list: " + labels().suffix(2600))
        let add = any(["Αφετηρ", "Home Screen"]); guard add.waitForExistence(timeout: 30) else { print("TAPS FAIL no home screen"); return }
        print("TAPS add is called: " + add.label); if !add.isHittable { at(0.8, x: 0.5).press(forDuration: 0.05, thenDragTo: at(0.4, x: 0.5)); sleep(4) }
        add.tap(); sleep(15); shot("b4-add"); print("TAPS add: " + labels().suffix(900))
    }
}
