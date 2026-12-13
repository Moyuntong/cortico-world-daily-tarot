import AppKit
import WebKit
import UniformTypeIdentifiers

final class TarotPanel: NSPanel {
    override var canBecomeKey: Bool { true }
}

final class Overlay: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKScriptMessageHandler, WKScriptMessageHandlerWithReply, NSWindowDelegate {
    let url: URL
    var window: NSWindow?
    var ready = false

    init(url: URL) { self.url = url }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.userContentController.add(self, name: "tarot")
        config.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "saveTarotPNG")
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = self
        view.setValue(false, forKey: "drawsBackground")
        let mouse = NSEvent.mouseLocation
        let screen = NSScreen.screens.first { $0.frame.contains(mouse) } ?? NSScreen.main
        let visible = screen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 960, height: 720)
        let width = min(1440, visible.width * 0.97)
        let height = min(1020, visible.height * 0.97)
        let bounds = NSRect(x: visible.midX - width / 2, y: visible.midY - height / 2,
                            width: width, height: height)
        let panel = TarotPanel(contentRect: bounds, styleMask: [.borderless, .nonactivatingPanel],
                            backing: .buffered, defer: false)
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.level = .floating
        panel.hasShadow = false
        panel.isMovableByWindowBackground = true
        panel.collectionBehavior = [.moveToActiveSpace, .fullScreenAuxiliary]
        panel.delegate = self
        panel.contentView = view
        window = panel
        view.load(URLRequest(url: url))
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        exit(EXIT_FAILURE)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        exit(EXIT_FAILURE)
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let next = action.request.url
        decisionHandler(next?.scheme == url.scheme && next?.host == url.host && next?.port == url.port ? .allow : .cancel)
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame,
              message.frameInfo.securityOrigin.host == url.host,
              message.frameInfo.securityOrigin.port == url.port,
              let command = message.body as? String else { return }
        if command == "ready", !ready {
            ready = true
            window?.makeKeyAndOrderFront(nil)
            print("READY")
            fflush(stdout)
        } else if command == "close" {
            NSApp.terminate(nil)
        }
    }

    // WKWebView has no download shelf. Keep the destination entirely in the system save dialog.
    private var saving = false
    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.name == "saveTarotPNG", message.frameInfo.isMainFrame,
              message.frameInfo.securityOrigin.host == url.host,
              message.frameInfo.securityOrigin.port == url.port, !saving,
              let owner = window, let encoded = message.body as? String, encoded.utf8.count < 10_000_000,
              let data = Data(base64Encoded: encoded),
              data.starts(with: [137, 80, 78, 71, 13, 10, 26, 10]),
              let image = NSBitmapImageRep(data: data),
              image.pixelsWide == 1080, image.pixelsHigh == 1440 else {
            replyHandler(nil, "无效的纪念卡"); return
        }
        saving = true
        let dialog = NSSavePanel()
        dialog.allowedContentTypes = [.png]
        dialog.nameFieldStringValue = "Daily-Tarot.png"
        dialog.canCreateDirectories = true
        dialog.beginSheetModal(for: owner) { response in
            self.saving = false
            guard response == .OK, let destination = dialog.url else {
                replyHandler(false, nil); return
            }
            do {
                try data.write(to: destination, options: .atomic)
                replyHandler(true, nil)
            } catch { replyHandler(nil, "未能保存图片") }
        }
    }

    func windowWillClose(_ notification: Notification) { NSApp.terminate(nil) }
}

guard CommandLine.arguments.count == 2,
      let url = URL(string: CommandLine.arguments[1]),
      url.scheme == "http", url.host == "127.0.0.1" else { exit(EXIT_FAILURE) }
let app = NSApplication.shared
let delegate = Overlay(url: url)
app.setActivationPolicy(.accessory)
app.delegate = delegate
app.run()
