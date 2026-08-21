import SwiftUI

struct OnboardingView: View {
    let finish: () -> Void
    @State private var step = 0
    @State private var dontShowAgain = false

    private let slides = MimoCopy.onboarding

    var body: some View {
        ZStack {
            Color(red: 0.35, green: 0.42, blue: 0.48).ignoresSafeArea()
            VStack(alignment: .center, spacing: 24) {
                HStack(spacing: 12) {
                    ForEach(slides.indices, id: \.self) { index in
                        Capsule()
                            .fill(index == step ? .white : .white.opacity(0.35))
                            .frame(width: index == step ? 42 : 24, height: 6)
                    }
                }
                .frame(maxWidth: .infinity)

                CatIconView(size: 86)
                    .padding(.top, 70)

                Text(slides[step])
                    .font(.system(size: 32, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)
                    .lineSpacing(8)
                    .frame(maxWidth: .infinity)

                Text("记录很轻，洞察很深。")
                    .font(.headline)
                    .foregroundStyle(.white.opacity(0.72))
                    .multilineTextAlignment(.center)

                Toggle("以后不再显示", isOn: $dontShowAgain)
                    .tint(.white)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(.white.opacity(0.78))

                Spacer()

                Button {
                    if step == slides.count - 1 {
                        finish()
                    } else {
                        withAnimation(.easeInOut(duration: 0.25)) {
                            step += 1
                        }
                    }
                } label: {
                    HStack {
                        Spacer()
                        Text(step == slides.count - 1 ? "开始使用" : "继续")
                        Spacer()
                    }
                    .font(.title3.weight(.bold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 22)
                    .frame(height: 64)
                    .background(.white.opacity(0.18), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
                }

                Button("跳过介绍", action: finish)
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(.white.opacity(0.5))
                    .frame(maxWidth: .infinity)
            }
            .padding(28)
        }
    }
}

#Preview("Onboarding") {
    OnboardingView {}
}
