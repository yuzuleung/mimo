import SwiftUI

struct TodayView: View {
    let recordedToday: Bool
    let startCheckIn: () -> Void

    private var recentEntries: [MimoEntry] {
        let entries = MockData.entries
        return entries.count > 7 ? Array(entries.suffix(7)) : entries
    }

    var body: some View {
        ZStack {
            MimoTheme.background.ignoresSafeArea()
            VStack(alignment: .leading, spacing: 0) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(MimoCopy.todayGreeting)
                        .font(.system(size: 32, weight: .bold, design: .rounded))
                        .foregroundStyle(.white)
                    Text(MimoCopy.todayStatus)
                        .font(.headline)
                        .foregroundStyle(MimoTheme.textSecondary)
                }
                .padding(.top, 32)

                Spacer()

                Button(action: startCheckIn) {
                    VStack(spacing: 22) {
                        CatIconView(assetName: recordedToday ? Mood.calm.assetName : MoodAsset.neutral, size: 178)
                            .shadow(color: .white.opacity(0.12), radius: 20)
                        Image(systemName: "plus")
                            .font(.system(size: 72, weight: .light))
                            .foregroundStyle(.white)
                            .frame(width: 118, height: 118)
                            .background(.white.opacity(0.10), in: Circle())
                    }
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("添加今天的心情")

                Spacer()

                TodayBottomSummary(entries: recentEntries)
                    .padding(.bottom, 18)
            }
            .padding(.horizontal, MimoTheme.pagePadding)
        }
        .navigationBarHidden(true)
    }
}

private struct TodayBottomSummary: View {
    let entries: [MimoEntry]
    
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            VStack(alignment: .leading, spacing: 8) {
                Text("小发现")
                    .font(.headline.weight(.bold))
                    .foregroundStyle(.white.opacity(0.70))
                Text(MimoCopy.todayInsight)
                    .font(.headline.weight(.bold))
                    .foregroundStyle(.white)
                    .fixedSize(horizontal: false, vertical: true)
            }

            VStack(alignment: .leading, spacing: 12) {
                Text("最近几天")
                    .font(.headline.weight(.bold))
                    .foregroundStyle(.white.opacity(0.72))
                HStack(spacing: 0) {
                    ForEach(Array(entries.enumerated()), id: \.element.id) { index, entry in
                        VStack(spacing: 6) {
                            Circle()
                                .fill(entry.mood.color)
                                .frame(width: 36, height: 36)
                                .overlay {
                                    Image(entry.mood.assetName)
                                        .resizable()
                                        .scaledToFit()
                                        .padding(7)
                                }
                            Text(entry.day)
                                .font(.caption2.weight(.bold))
                                .foregroundStyle(.white.opacity(0.62))
                        }
                        if index < entries.count - 1 {
                            Spacer(minLength: 8)
                        }
                    }
                }
                .frame(maxWidth: .infinity)
            }
        }
    }
}

#Preview("Today") {
    NavigationStack {
        TodayView(recordedToday: false) {}
    }
}
