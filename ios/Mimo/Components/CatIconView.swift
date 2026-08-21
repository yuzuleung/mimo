import SwiftUI

struct CatIconView: View {
    var assetName = "moodImg_1"
    var size: CGFloat = 96

    var body: some View {
        Image(assetName)
            .resizable()
            .scaledToFit()
            .frame(width: size, height: size)
            .accessibilityHidden(true)
    }
}

struct MimoPageHeader: View {
    let title: String
    var subtitle: String?

    var body: some View {
        HStack(alignment: .center, spacing: 16) {
            CatIconView(size: 58)
            VStack(alignment: .leading, spacing: 5) {
                Text(title)
                    .font(.title2.weight(.bold))
                    .foregroundStyle(.white)
                    .fixedSize(horizontal: false, vertical: true)
                if let subtitle {
                    Text(subtitle)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(MimoTheme.textSecondary)
                }
            }
            Spacer(minLength: 0)
        }
        .padding(.horizontal, MimoTheme.pagePadding)
        .padding(.top, 18)
    }
}

struct SoftCard<Content: View>: View {
    var color: Color = .white.opacity(0.16)
    @ViewBuilder var content: Content

    var body: some View {
        content
            .padding(20)
            .background(color, in: RoundedRectangle(cornerRadius: MimoTheme.radius, style: .continuous))
    }
}

#Preview("Components") {
    ZStack {
        Color(red: 0.19, green: 0.23, blue: 0.27).ignoresSafeArea()
        VStack(spacing: 24) {
            CatIconView(size: 96)
            MimoPageHeader(title: "想说什么都可以，我先听。")
            SoftCard {
                Text("记录很轻，洞察很深。")
                    .font(.headline)
                    .foregroundStyle(.white)
            }
        }
    }
}
