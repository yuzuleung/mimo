import SwiftUI

enum InsightMode: String, CaseIterable, Identifiable {
    case week = "过去7日"
    case month = "本月"
    var id: String { rawValue }
}

struct InsightView: View {
    @State private var mode: InsightMode = .week

    var body: some View {
        ZStack {
            MimoTheme.background.ignoresSafeArea()
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    MimoPageHeader(title: MimoCopy.insightTitle)
                    Picker("Insight range", selection: $mode) {
                        ForEach(InsightMode.allCases) { item in
                            Text(item.rawValue).tag(item)
                        }
                    }
                    .pickerStyle(.segmented)
                    .padding(.horizontal, 24)

                    if mode == .week {
                        WeeklyInsightView()
                    } else {
                        MonthlyInsightView()
                    }
                }
                .padding(.bottom, 40)
            }
        }
        .navigationBarHidden(true)
    }
}

struct WeeklyInsightView: View {
    var body: some View {
        VStack(spacing: 16) {
            SoftCard {
                VStack(alignment: .leading, spacing: 18) {
                    Text("7日情绪图")
                        .font(.title3.weight(.bold))
                    HStack(alignment: .bottom, spacing: 0) {
                        ForEach(Array(MockData.entries.enumerated()), id: \.element.id) { index, entry in
                            VStack(spacing: 8) {
                                ZStack(alignment: .top) {
                                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                                        .fill(entry.mood.color)
                                        .frame(width: 34, height: CGFloat(42 + entry.score) * 0.9)
                                    Image(entry.mood.assetName)
                                        .resizable()
                                        .scaledToFit()
                                        .frame(width: 30, height: 30)
                                        .padding(.top, 4)
                                }
                                Text(entry.day)
                                    .font(.caption.weight(.bold))
                            }
                            if index < MockData.entries.count - 1 {
                                Spacer(minLength: 8)
                            }
                        }
                    }
                    .frame(maxWidth: .infinity)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .foregroundStyle(.white)
            }

            InsightTileView(color: .teal, icon: Mood.calm.assetName, title: "AI Insight") {
                Text("最近散步后的几次记录，好像都比较平静。")
            }
            InsightTileView(color: .green, icon: "moodImg_1", title: "情绪高点") {
                Text("周日比较明亮。那天有摄影、朋友和运动。")
            }
            InsightTileView(color: .brown, icon: "moodImg_5", title: "情绪低点") {
                Text("周五比较累。那天记录在比较晚的时候。")
            }
        }
        .padding(.horizontal, MimoTheme.pagePadding)
    }
}

struct MonthlyInsightView: View {
    var body: some View {
        VStack(spacing: 16) {
            SoftCard {
                VStack(alignment: .leading, spacing: 16) {
                    Text("月度情绪色图")
                        .font(.title3.weight(.bold))
                    MonthMoodColorGrid(entries: Array(MockData.monthEntries.prefix(31)))
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .foregroundStyle(.white)
            }
            InsightTileView(color: .gray, icon: Mood.calm.assetName, title: "AI月度总结") {
                Text("这个月有几次晚上的记录比较低。可以先留意一下。")
            }
            InsightTileView(color: .teal, icon: "moodImg_2", title: "Recovery Pattern") {
                Text("散步、摄影、和朋友见面后，记录里常出现平静或开心。")
            }
            InsightTileView(color: .red, icon: "moodImg_5", title: "Stress Pattern") {
                Text("加班和深夜记录一起出现时，低能量多一些。")
            }
        }
        .padding(.horizontal, MimoTheme.pagePadding)
    }
}

private struct MonthMoodColorGrid: View {
    let entries: [MimoEntry]

    private var rows: [[MimoEntry?]] {
        stride(from: 0, to: entries.count, by: 7).map { start in
            let slice = entries[start..<min(start + 7, entries.count)].map(Optional.some)
            return slice + Array(repeating: nil, count: max(0, 7 - slice.count))
        }
    }

    var body: some View {
        VStack(spacing: 8) {
            ForEach(rows.indices, id: \.self) { rowIndex in
                HStack(spacing: 8) {
                    ForEach(rows[rowIndex].indices, id: \.self) { columnIndex in
                        MonthMoodCell(entry: rows[rowIndex][columnIndex])
                    }
                }
            }
        }
        .frame(maxWidth: .infinity)
    }
}

private struct MonthMoodCell: View {
    let entry: MimoEntry?

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(fillColor)
            if let entry, entry.score > 0 {
                Image(entry.mood.assetName)
                    .resizable()
                    .scaledToFit()
                    .padding(8)
            }
        }
        .frame(maxWidth: .infinity)
        .frame(height: 44)
    }

    private var fillColor: Color {
        guard let entry else { return .clear }
        return entry.score > 0 ? entry.mood.color : .white.opacity(0.12)
    }
}

struct InsightTileView<Content: View>: View {
    let color: Color
    let icon: String
    let title: String
    @ViewBuilder var content: Content

    var body: some View {
        SoftCard(color: color.opacity(0.24)) {
            VStack(alignment: .leading, spacing: 12) {
                Image(icon).resizable().scaledToFit().frame(width: 50, height: 50)
                Text(title)
                    .font(.title3.weight(.bold))
                content
                    .font(.headline)
                    .foregroundStyle(.white.opacity(0.78))
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .foregroundStyle(.white)
        }
    }
}

#Preview("Insight") {
    NavigationStack {
        InsightView()
    }
}
