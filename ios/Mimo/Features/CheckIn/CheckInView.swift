import SwiftUI

enum CheckInStep: Int, CaseIterable {
    case mood
    case energy
    case activity
    case note
    case done
}

struct CheckInView: View {
    let complete: () -> Void
    let openChat: () -> Void
    let close: () -> Void

    @State private var step: CheckInStep = .mood
    @State private var mood: Mood = .calm
    @State private var energy: Energy = .medium
    @State private var selectedGroup = ActivityCatalog.groups[0].id
    @State private var selectedActivities: Set<String> = ["工作"]
    @State private var note = ""

    private let timeText = "周三 2026年8月19日 18:42"

    var body: some View {
        ZStack {
            mood.color.ignoresSafeArea()
                .animation(.easeInOut(duration: 0.35), value: mood)
            Rectangle()
                .fill(Color(red: 0.23, green: 0.27, blue: 0.30).opacity(step == .done ? 0.24 : 0.66))
                .ignoresSafeArea()

            VStack(spacing: 0) {
                if step != .done {
                    question
                }
                content
                Spacer(minLength: 0)
                if step != .done {
                    bottomChrome
                }
            }
        }
    }

    private var question: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(step == .note ? "18:42" : timeText)
                .font(.subheadline.weight(.bold))
                .foregroundStyle(.white.opacity(0.58))
            Text(title)
                .font(.system(size: 34, weight: .bold, design: .rounded))
                .foregroundStyle(.white)
                .lineSpacing(6)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.horizontal, 28)
        .padding(.top, 42)
        .padding(.bottom, 28)
    }

    @ViewBuilder
    private var content: some View {
        switch step {
        case .mood:
            moodStep
        case .energy:
            energyStep
        case .activity:
            activityStep
        case .note:
            noteStep
        case .done:
            doneStep
        }
    }

    private var title: String {
        switch step {
        case .mood: "现在的心情怎么样？"
        case .energy: "现在的能量怎么样？"
        case .activity: "今天主要发生了什么？"
        case .note: "想再留下一点什么吗？"
        case .done: ""
        }
    }

    private var moodStep: some View {
        VStack(spacing: 24) {
            CatIconView(assetName: mood.assetName, size: 132)
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 3), spacing: 12) {
                ForEach(Mood.allCases) { item in
                    Button {
                        withAnimation(.spring(response: 0.3, dampingFraction: 0.8)) {
                            mood = item
                        }
                    } label: {
                        VStack(spacing: 8) {
                            Image(item.assetName).resizable().scaledToFit().frame(width: 42, height: 42)
                            Text(item.rawValue).font(.headline)
                        }
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 13)
                        .background(item.color, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
                        .overlay {
                            RoundedRectangle(cornerRadius: 20, style: .continuous)
                                .stroke(item == mood ? .white : .white.opacity(0.14), lineWidth: item == mood ? 2 : 1)
                        }
                        .scaleEffect(item == mood ? 1.04 : 1)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 24)
        }
    }

    private var energyStep: some View {
        VStack(spacing: 30) {
            CatIconView(assetName: energy.iconName, size: 152)
                .scaleEffect(energy == .high ? 1.06 : energy == .low ? 0.96 : 1)
                .animation(.easeInOut(duration: 0.8).repeatForever(autoreverses: true), value: energy)
            HStack(spacing: 12) {
                ForEach(Energy.allCases) { item in
                    Button {
                        energy = item
                    } label: {
                        VStack(spacing: 8) {
                            Text(item.rawValue).font(.largeTitle.weight(.bold))
                        }
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .frame(height: 120)
                        .background(energyColor(for: item), in: RoundedRectangle(cornerRadius: 24, style: .continuous))
                        .overlay {
                            RoundedRectangle(cornerRadius: 24, style: .continuous)
                                .stroke(item == energy ? .white : .white.opacity(0.14), lineWidth: item == energy ? 2 : 1)
                        }
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 24)
        }
    }

    private var activityStep: some View {
        VStack(alignment: .leading, spacing: 14) {
            Spacer()
                .frame(height: 68)

            ActivityGroupTabs(groups: MockData.activityGroups, selectedGroup: $selectedGroup)

            ActivityGrid(
                group: selectedActivityGroup,
                selectedActivities: $selectedActivities
            )

            Text("可以多选。")
                .font(.subheadline.weight(.bold))
                .foregroundStyle(.white.opacity(0.62))
                .padding(.horizontal, 24)
                .padding(.top, 2)
        }
        .frame(minHeight: 430)
    }

    private var noteStep: some View {
        VStack(spacing: 14) {
            optionalRow("添加照片", systemImage: "camera")
            optionalRow("语音", systemImage: "waveform")
            TextEditor(text: $note)
                .scrollContentBackground(.hidden)
                .foregroundStyle(.white)
                .font(.headline)
                .frame(height: 170)
                .padding(16)
                .background(mood.lightColor, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(alignment: .topLeading) {
                    if note.isEmpty {
                        Text("＋ 写一句话...")
                            .font(.headline.weight(.bold))
                            .foregroundStyle(.white.opacity(0.62))
                            .padding(28)
                    }
                }
            Text("可跳过")
                .font(.subheadline.weight(.bold))
                .foregroundStyle(.white.opacity(0.58))
                .frame(maxWidth: .infinity, alignment: .leading)
            Button("完成记录") {
                withAnimation(.easeInOut(duration: 0.25)) {
                    step = .done
                }
            }
            .font(.headline.weight(.bold))
            .foregroundStyle(.white)
            .frame(maxWidth: .infinity)
            .frame(height: 54)
            .background(mood.lightColor, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
            .buttonStyle(.plain)
            Button("完成，并和 Mimo 聊聊", action: openChat)
                .font(.headline)
                .foregroundStyle(.white.opacity(0.76))
                .underline()
                .buttonStyle(.plain)
        }
        .padding(.horizontal, 24)
    }

    private var doneStep: some View {
        VStack(spacing: 22) {
            Spacer()
            CatIconView(assetName: mood.assetName, size: 160)
                .shadow(color: .white.opacity(0.28), radius: 30)
            Text(MimoCopy.completion(for: mood))
                .font(.system(size: 31, weight: .bold, design: .rounded))
                .foregroundStyle(.white)
                .multilineTextAlignment(.center)
            Text("\(mood.rawValue) · 能量\(energy.rawValue) · \(selectedActivities.sorted().joined(separator: " / ")) · 18:42")
                .font(.subheadline.weight(.bold))
                .foregroundStyle(.white.opacity(0.70))
                .multilineTextAlignment(.center)
            HStack {
                Button("查看七天", action: complete)
                    .font(.headline.weight(.bold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 18)
                    .frame(height: 50)
                    .background(mood.lightColor, in: Capsule())
                    .buttonStyle(.plain)
                Button("和 Mimo 说说", action: openChat)
                    .font(.headline.weight(.bold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 18)
                    .frame(height: 50)
                    .background(mood.lightColor, in: Capsule())
                    .buttonStyle(.plain)
            }
            Spacer()
        }
        .padding(28)
    }

    private var bottomChrome: some View {
        HStack(spacing: 18) {
            Button(action: close) {
                Image(systemName: "xmark")
                    .font(.system(size: 24, weight: .black, design: .rounded))
                    .frame(width: 52, height: 52)
                    .rotationEffect(.degrees(-4))
                .frame(width: 52, height: 52)
            }
            .buttonStyle(.plain)
            HStack(spacing: 10) {
                ForEach(CheckInStep.allCases.dropLast(), id: \.rawValue) { item in
                    Button {
                        withAnimation(.easeInOut(duration: 0.25)) {
                            step = item
                        }
                    } label: {
                        Capsule()
                            .fill(item.rawValue == min(step.rawValue, 3) ? .white : .white.opacity(0.32))
                            .frame(width: item.rawValue == min(step.rawValue, 3) ? 38 : 22, height: 6)
                    }
                    .buttonStyle(.plain)
                }
            }
            .frame(maxWidth: .infinity)
            Button(action: next) {
                Image(systemName: step == .note ? "checkmark" : "arrow.right")
                    .font(.system(size: 27, weight: .black, design: .rounded))
                    .frame(width: 56, height: 56)
                    .rotationEffect(.degrees(step == .note ? 0 : -3))
                .frame(width: 56, height: 56)
            }
            .buttonStyle(.plain)
        }
        .foregroundStyle(.white)
        .padding(.horizontal, 22)
        .padding(.vertical, 16)
    }

    private func energyColor(for item: Energy) -> Color {
        switch item {
        case .low:
            return mood.darkColor
        case .medium:
            return mood.color
        case .high:
            return mood.lightColor
        }
    }

    private var selectedActivityGroup: ActivityGroup {
        MockData.activityGroups.first { $0.id == selectedGroup } ?? MockData.activityGroups[0]
    }

    private func optionalRow(_ title: String, systemImage: String) -> some View {
        HStack {
            Text("＋ \(title)")
            Spacer()
            Image(systemName: systemImage)
        }
        .font(.headline.weight(.bold))
        .foregroundStyle(.white.opacity(0.80))
        .padding(18)
        .background(mood.lightColor, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        .buttonStyle(.plain)
    }

    private func next() {
        withAnimation(.easeInOut(duration: 0.25)) {
            switch step {
            case .mood: step = .energy
            case .energy: step = .activity
            case .activity: step = .note
            case .note: step = .done
            case .done: complete()
            }
        }
    }

}

#Preview("Check-in") {
    CheckInView {} openChat: {} close: {}
}

private struct ActivityGroupTabs: View {
    let groups: [ActivityGroup]
    @Binding var selectedGroup: String

    var body: some View {
        HStack(spacing: 26) {
            ForEach(groups) { group in
                Button {
                    withAnimation(.easeInOut(duration: 0.2)) {
                        selectedGroup = group.id
                    }
                } label: {
                    Text(group.title)
                        .font(.headline.weight(.bold))
                        .foregroundStyle(group.id == selectedGroup ? group.color : .white.opacity(0.58))
                        .padding(.bottom, 8)
                        .overlay(alignment: .bottom) {
                            Rectangle()
                                .fill(group.id == selectedGroup ? group.color : .clear)
                                .frame(height: 3)
                        }
                }
            }
        }
        .padding(.horizontal, 24)
        .padding(.top, 2)
    }
}

private struct ActivityGrid: View {
    let group: ActivityGroup
    @Binding var selectedActivities: Set<String>

    private let columns = Array(repeating: GridItem(.flexible(), spacing: 8), count: 4)

    var body: some View {
        LazyVGrid(columns: columns, spacing: 8) {
            ForEach(group.items, id: \.self) { activity in
                ActivityButton(
                    title: activity,
                    symbol: ActivityCatalog.symbol(for: activity),
                    color: group.color,
                    isSelected: selectedActivities.contains(activity)
                ) {
                    if selectedActivities.contains(activity) {
                        selectedActivities.remove(activity)
                    } else {
                        selectedActivities.insert(activity)
                    }
                }
            }
        }
        .padding(.horizontal, 24)
    }
}

private struct ActivityButton: View {
    let title: String
    let symbol: String
    let color: Color
    let isSelected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(spacing: 6) {
                Image(systemName: symbol)
                    .font(.system(size: 18, weight: .semibold))
                Text(title)
                    .font(.caption2.weight(.bold))
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
            }
            .foregroundStyle(.white)
            .frame(maxWidth: .infinity)
            .frame(height: 52)
            .background(
                isSelected ? color : Color(red: 0.43, green: 0.48, blue: 0.51),
                in: RoundedRectangle(cornerRadius: 14, style: .continuous)
            )
            .overlay {
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .stroke(isSelected ? .white.opacity(0.86) : .white.opacity(0.10), lineWidth: 1.4)
            }
            .scaleEffect(isSelected ? 1.03 : 1)
        }
        .buttonStyle(.plain)
    }
}
