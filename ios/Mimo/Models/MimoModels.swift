import SwiftUI

enum Mood: String, CaseIterable, Identifiable {
    case great = "很好"
    case happy = "开心"
    case calm = "平静"
    case normal = "普通"
    case tired = "疲惫"
    case low = "低落"
    case awful = "很差"

    var id: String { rawValue }

    var color: Color {
        switch self {
        case .great: Color(red: 0.78, green: 0.45, blue: 0.25)
        case .happy: Color(red: 0.75, green: 0.60, blue: 0.28)
        case .calm: Color(red: 0.35, green: 0.57, blue: 0.49)
        case .normal: Color(red: 0.43, green: 0.51, blue: 0.58)
        case .tired: Color(red: 0.48, green: 0.40, blue: 0.58)
        case .low: Color(red: 0.38, green: 0.48, blue: 0.58)
        case .awful: Color(red: 0.17, green: 0.21, blue: 0.26)
        }
    }

    var lightColor: Color {
        switch self {
        case .great: Color(red: 0.88, green: 0.58, blue: 0.38)
        case .happy: Color(red: 0.86, green: 0.72, blue: 0.44)
        case .calm: Color(red: 0.48, green: 0.68, blue: 0.60)
        case .normal: Color(red: 0.56, green: 0.64, blue: 0.70)
        case .tired: Color(red: 0.60, green: 0.52, blue: 0.70)
        case .low: Color(red: 0.52, green: 0.62, blue: 0.72)
        case .awful: Color(red: 0.31, green: 0.36, blue: 0.42)
        }
    }

    var darkColor: Color {
        switch self {
        case .great: Color(red: 0.58, green: 0.33, blue: 0.18)
        case .happy: Color(red: 0.56, green: 0.44, blue: 0.20)
        case .calm: Color(red: 0.25, green: 0.43, blue: 0.36)
        case .normal: Color(red: 0.31, green: 0.38, blue: 0.44)
        case .tired: Color(red: 0.36, green: 0.30, blue: 0.46)
        case .low: Color(red: 0.28, green: 0.36, blue: 0.46)
        case .awful: Color(red: 0.11, green: 0.14, blue: 0.18)
        }
    }

    var assetName: String {
        MoodAsset.name(for: self)
    }
}

enum Energy: String, CaseIterable, Identifiable {
    case low = "低"
    case medium = "中"
    case high = "高"

    var id: String { rawValue }

    var helper: String {
        switch self {
        case .low: "偏低"
        case .medium: "还可以"
        case .high: "比较足"
        }
    }

    var iconName: String {
        switch self {
        case .low: "moodImg_5"
        case .medium: "moodImg_1"
        case .high: "moodImg_2"
        }
    }

    var color: Color {
        switch self {
        case .low: Color(red: 0.38, green: 0.44, blue: 0.52)
        case .medium: Color(red: 0.35, green: 0.59, blue: 0.50)
        case .high: Color(red: 0.78, green: 0.58, blue: 0.32)
        }
    }
}

struct MimoEntry: Identifiable {
    let id = UUID()
    var day: String
    var date: String
    var mood: Mood
    var energy: Energy
    var time: String
    var activities: [String]
    var note: String?
    var score: Int
}

struct MimoProfile: Equatable {
    var nickname = "Yuzu"
    var age = "22"
    var gender = ""
    var mbti = ""
    var height = ""
    var weight = ""
    var job = ""
    var interests = ""
}
