import SwiftUI

struct AIChatView: View {
    @State private var draft = ""
    @State private var confirming = false
    @State private var saved = false
    @State private var sentMessages: [ChatMessage] = []
    @State private var reviewText = "心情：说不上来\n时间：今天下班后\n发生了什么：下班后有点空\n备注：先记下来，不需要解释原因。"
    @State private var savedRecordText = ""

    var body: some View {
        ZStack {
            MimoTheme.background.ignoresSafeArea()
            VStack(spacing: 0) {
                MimoPageHeader(title: MimoCopy.aiTitle)
                ScrollView {
                    VStack(spacing: 14) {
                        ChatBubbleView(role: .user, text: "今天下班后有点空，但说不上来为什么。")
                        VStack(alignment: .leading, spacing: 6) {
                            ChatBubbleView(role: .mimo, text: MimoCopy.chatReply)
                            addRecordButton(for: MimoCopy.chatReply)
                        }
                        ForEach(sentMessages) { message in
                            VStack(alignment: message.role == .user ? .trailing : .leading, spacing: 6) {
                                ChatBubbleView(role: message.role, text: message.text)
                                if message.role == .mimo {
                                    addRecordButton(for: message.text)
                                }
                            }
                        }
                        if confirming {
                            VStack(alignment: .leading, spacing: 12) {
                                Text(MimoCopy.addRecordPrompt)
                                    .font(.headline.weight(.bold))
                                TextEditor(text: $reviewText)
                                    .scrollContentBackground(.hidden)
                                    .font(.subheadline.weight(.semibold))
                                    .frame(minHeight: 110)
                                    .padding(10)
                                    .background(.white.opacity(0.10), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                                HStack {
                                    Button("先不了") { confirming = false }
                                    Spacer()
                                    Button("确认加入") {
                                        savedRecordText = reviewText
                                        saved = true
                                        confirming = false
                                    }
                                }
                            }
                            .foregroundStyle(.white)
                            .padding(16)
                            .background(.white.opacity(0.12), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                        }
                        if saved {
                            Text(savedRecordText)
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(.white.opacity(0.82))
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding(14)
                                .background(.white.opacity(0.10), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
                            ChatBubbleView(role: .mimo, text: "好的，已加入今天记录。")
                        }
                    }
                    .padding(24)
                }

                HStack(spacing: 10) {
                    TextField("写一点点...", text: $draft, axis: .vertical)
                        .lineLimit(1...3)
                        .padding(.horizontal, 16)
                        .padding(.vertical, 12)
                        .background(.white.opacity(0.14), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                    Button("发送") { sendDraft() }
                }
                .font(.headline.weight(.bold))
                .foregroundStyle(.white)
                .padding(.horizontal, 18)
                .padding(.bottom, 14)
            }
        }
        .navigationBarHidden(true)
    }

    private func sendDraft() {
        let message = draft.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !message.isEmpty else { return }
        sentMessages.append(ChatMessage(role: .user, text: message))
        sentMessages.append(ChatMessage(role: .mimo, text: "嗯，我听到了。可以先把“\(message)”这样留下来，之后再慢慢看。"))
        draft = ""
    }

    private func addRecordButton(for text: String) -> some View {
        Button("加入记录") {
            reviewText = recordSummary(from: text)
            confirming = true
        }
        .font(.caption.weight(.bold))
        .foregroundStyle(.white.opacity(0.74))
        .padding(.horizontal, 10)
        .padding(.vertical, 5)
        .background(.white.opacity(0.10), in: Capsule())
    }

    private func recordSummary(from text: String) -> String {
        let mood = inferredMood(from: text)
        let summary = summarizedEvent(from: text)
        return "心情：\(mood)\n时间：刚刚\n发生了什么：\(summary)\n备注：从聊天里加入。"
    }

    private func inferredMood(from text: String) -> String {
        if text.contains("开心") || text.contains("好") || text.contains("喜欢") {
            return "开心"
        }
        if text.contains("累") || text.contains("疲") {
            return "疲惫"
        }
        if text.contains("空") || text.contains("低") || text.contains("难过") {
            return "低落"
        }
        if text.contains("平静") || text.contains("慢慢") {
            return "平静"
        }
        return "普通"
    }

    private func summarizedEvent(from text: String) -> String {
        let cleaned = text.replacingOccurrences(of: "嗯，我听到了。可以先把“", with: "")
            .replacingOccurrences(of: "”这样留下来，之后再慢慢看。", with: "")
        if cleaned.count <= 22 {
            return cleaned
        }
        return String(cleaned.prefix(22)) + "..."
    }
}

enum ChatRole {
    case user
    case mimo
}

struct ChatMessage: Identifiable {
    let id = UUID()
    let role: ChatRole
    let text: String
}

struct ChatBubbleView: View {
    let role: ChatRole
    let text: String

    var body: some View {
        HStack {
            if role == .user { Spacer(minLength: 40) }
            Text(text)
                .font(.headline)
                .foregroundStyle(.white)
                .padding(16)
                .background(role == .user ? .white.opacity(0.20) : .white.opacity(0.11), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            if role == .mimo { Spacer(minLength: 40) }
        }
    }
}

#Preview("AI Chat") {
    NavigationStack {
        AIChatView()
    }
}
