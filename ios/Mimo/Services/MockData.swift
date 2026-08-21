import Foundation

enum MockData {
    static let dailyQuotes = MimoCopy.dailyQuotes

    static let activityGroups = ActivityCatalog.groups

    static let entries: [MimoEntry] = [
        .init(day: "一", date: "8/10", mood: .calm, energy: .medium, time: "20:18", activities: ["工作", "散步"], note: "晚饭后走了一小段路。", score: 67),
        .init(day: "二", date: "8/11", mood: .happy, energy: .high, time: "16:42", activities: ["学习", "摄影", "朋友"], note: nil, score: 82),
        .init(day: "三", date: "8/12", mood: .normal, energy: .medium, time: "21:07", activities: ["工作", "通勤"], note: nil, score: 56),
        .init(day: "四", date: "8/13", mood: .tired, energy: .low, time: "23:38", activities: ["加班", "通勤"], note: "有点晚了，先睡。", score: 39),
        .init(day: "五", date: "8/14", mood: .low, energy: .low, time: "22:14", activities: ["加班", "晚睡"], note: nil, score: 32),
        .init(day: "六", date: "8/15", mood: .calm, energy: .medium, time: "12:26", activities: ["散步", "购物"], note: nil, score: 70),
        .init(day: "日", date: "8/16", mood: .great, energy: .high, time: "15:44", activities: ["摄影", "朋友", "运动"], note: nil, score: 88)
    ]

    static var monthEntries: [MimoEntry] {
        (0..<180).map { index in
            var entry = entries[index % entries.count]
            entry.date = "\(index / 30 + 3)/\(index % 30 + 1)"
            entry.score = index % 13 == 0 ? 0 : max(24, min(92, entry.score + ((index % 5) - 2) * 5))
            return entry
        }
    }
}
