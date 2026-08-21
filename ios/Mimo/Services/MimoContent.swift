import SwiftUI

enum MimoTheme {
    static let background = Color(red: 0.19, green: 0.23, blue: 0.27)
    static let panel = Color.white.opacity(0.11)
    static let panelStrong = Color.white.opacity(0.18)
    static let textSecondary = Color.white.opacity(0.66)
    static let radius: CGFloat = 22
    static let pagePadding: CGFloat = 24
}

enum MimoCopy {
    static let dailyQuotes = [
        "你要相信，每一天的微小努力，都在慢慢发光。",
        "温柔地对待自己，也是一种向前走。",
        "今天已经很好了，明天可以再轻轻试一次。",
        "把脚步放慢一点，也没有关系。"
    ]

    static let onboarding = [
        "嗨，我是 Mimo。每天几秒，把此刻留下来。",
        "过一段时间，再一起看看最近发生了什么。",
        "这里不是诊断，也不是打分。只是一个小小的记录空间。"
    ]

    static let todayGreeting = "晚上好，Yuzu"
    static let todayStatus = "今天怎么样？"
    static let todayCTA = ""
    static let todayInsight = "最近散步后的几次记录，好像都比较平静。"

    static let journeyTitle = "回看自己的记录。"
    static let insightTitle = "先记下来，慢慢看看就好。"
    static let aiTitle = "想说什么都可以，我先听。"

    static let chatReply = "下班以后突然有点空，这种感觉也可以先记下来。"
    static let addRecordPrompt = "要把这句话放进今天的记录吗？"

    static func completion(for mood: Mood) -> String {
        switch mood {
        case .great, .happy:
            return "今天似乎很开心。有什么想和 Mimo 分享吗？"
        case .calm:
            return "这一刻挺平静的，已经记下来了。"
        case .normal:
            return "今天这一刻，先这样记下来。"
        case .tired:
            return "今天好像有点累。要和 Mimo 说说吗？"
        case .low, .awful:
            return "今天似乎心情不太好。要和 Mimo 说说吗？"
        }
    }
}

enum MoodAsset {
    static func name(for mood: Mood) -> String {
        switch mood {
        case .great: "moodImg_2"
        case .happy: "moodImg_1"
        case .calm: "moodImg_1"
        case .normal: "moodImg_4"
        case .tired: "moodImg_5"
        case .low: "moodImg_6"
        case .awful: "moodImg_8"
        }
    }

    static let neutral = "moodImg_1"
}

struct ActivityGroup: Identifiable {
    let id: String
    let title: String
    let color: Color
    let items: [String]
}

enum ActivityCatalog {
    static let groups: [ActivityGroup] = [
        .init(id: "life", title: "生活", color: Color(red: 0.10, green: 0.66, blue: 0.58), items: ["运动", "散步", "朋友", "家人", "独处", "购物", "甜食", "影视", "游戏", "摄影", "睡眠", "做饭", "阅读", "打扫", "洗澡", "咖啡", "音乐", "外出", "在家", "其他"]),
        .init(id: "work", title: "工作", color: Color(red: 0.92, green: 0.58, blue: 0.52), items: ["工作", "学习", "通勤", "加班", "会议", "作业", "截止日", "复习", "打工", "项目", "面试", "整理", "邮件", "汇报", "考试", "上课", "研究", "计划", "沟通", "休息"]),
        .init(id: "weather", title: "天气", color: Color(red: 0.54, green: 0.63, blue: 0.74), items: ["晴天", "阴天", "下雨", "闷热", "寒冷", "大风", "潮湿", "日落", "早起", "晚睡", "外出", "在家", "多云", "暴雨", "干燥", "降温", "升温", "夜晚", "清晨", "安静"])
    ]

    static func symbol(for activity: String) -> String {
        switch activity {
        case "运动": "figure.run"
        case "散步": "figure.walk"
        case "朋友": "person.2"
        case "家人": "house"
        case "独处": "moon"
        case "购物": "bag"
        case "甜食": "birthday.cake"
        case "影视": "play.rectangle"
        case "游戏": "gamecontroller"
        case "摄影": "camera"
        case "睡眠": "bed.double"
        case "做饭": "fork.knife"
        case "阅读": "book"
        case "打扫": "sparkles"
        case "洗澡": "drop"
        case "咖啡": "cup.and.saucer"
        case "音乐": "music.note"
        case "外出": "figure.wave"
        case "在家": "sofa"
        case "其他": "ellipsis"
        case "工作": "briefcase"
        case "学习": "book"
        case "通勤": "tram"
        case "加班": "clock"
        case "会议": "person.3"
        case "作业": "pencil"
        case "截止日": "calendar.badge.clock"
        case "复习": "text.book.closed"
        case "打工": "wrench.and.screwdriver"
        case "项目": "folder"
        case "面试": "person.crop.rectangle"
        case "整理": "tray.full"
        case "邮件": "envelope"
        case "汇报": "chart.bar"
        case "考试": "doc.text"
        case "上课": "rectangle.stack"
        case "研究": "magnifyingglass"
        case "计划": "checklist"
        case "沟通": "bubble.left.and.bubble.right"
        case "休息": "pause.circle"
        case "晴天": "sun.max"
        case "阴天": "cloud"
        case "下雨": "cloud.rain"
        case "闷热": "thermometer.sun"
        case "寒冷": "snowflake"
        case "大风": "wind"
        case "潮湿": "humidity"
        case "日落": "sunset"
        case "早起": "sunrise"
        case "晚睡": "moon.zzz"
        case "多云": "cloud.sun"
        case "暴雨": "cloud.heavyrain"
        case "干燥": "sun.max"
        case "降温": "thermometer"
        case "升温": "thermometer.sun"
        case "夜晚": "moon.stars"
        case "清晨": "sunrise"
        case "安静": "leaf"
        default: "circle"
        }
    }
}
