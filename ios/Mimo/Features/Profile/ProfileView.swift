import SwiftUI

struct ProfileView: View {
    @Binding var profile: MimoProfile
    @State private var showMoreAboutYou = false
    @State private var remindersEnabled = true
    @State private var language = "简体中文"
    @State private var savedProfile = MimoProfile()
    @State private var savedRemindersEnabled = true
    @State private var savedLanguage = "简体中文"
    private let languages = ["简体中文", "English", "日本語"]

    private var hasChanges: Bool {
        profile != savedProfile || remindersEnabled != savedRemindersEnabled || language != savedLanguage
    }

    var body: some View {
        ZStack {
            MimoTheme.background.ignoresSafeArea()
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    MimoPageHeader(title: "设置")
                    profileField("昵称", text: $profile.nickname)

                    HStack {
                        Text("提醒设置")
                            .font(.headline.weight(.bold))
                            .foregroundStyle(.white)
                        Spacer()
                        BorderedToggle(isOn: $remindersEnabled)
                    }
                    .padding(16)
                    .background(MimoTheme.panel, in: RoundedRectangle(cornerRadius: 20, style: .continuous))

                    VStack(alignment: .leading, spacing: 8) {
                        Text("语言")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(MimoTheme.textSecondary)
                        Picker("语言", selection: $language) {
                            ForEach(languages, id: \.self) { item in
                                Text(item).tag(item)
                            }
                        }
                        .pickerStyle(.menu)
                        .font(.headline)
                        .tint(.white)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(16)
                        .background(MimoTheme.panel, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                    }

                    Link(destination: URL(string: "http://localhost:3001/prd")!) {
                        HStack {
                            Text("关于 Mimo")
                            Spacer()
                            Image(systemName: "arrow.up.right")
                        }
                        .font(.headline.weight(.bold))
                        .foregroundStyle(.white)
                        .padding(18)
                        .background(MimoTheme.panel, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
                    }

                    settingRow("隐私", systemImage: "lock")
                    settingRow("重看 Onboarding", systemImage: "arrow.counterclockwise")

                    DisclosureGroup(isExpanded: $showMoreAboutYou) {
                        VStack(spacing: 14) {
                            profileField("年龄", text: $profile.age)
                            profileField("性别", text: $profile.gender)
                            profileField("MBTI", text: $profile.mbti)
                            profileField("身高", text: $profile.height)
                            profileField("体重", text: $profile.weight)
                            profileField("职业", text: $profile.job)
                            profileField("兴趣", text: $profile.interests)
                        }
                        .padding(.top, 12)
                    } label: {
                        Text("更多关于你（可选）")
                            .font(.headline.weight(.bold))
                            .foregroundStyle(.white)
                    }

                    Button("保存") {
                        savedProfile = profile
                        savedRemindersEnabled = remindersEnabled
                        savedLanguage = language
                    }
                        .font(.headline.weight(.bold))
                        .foregroundStyle(hasChanges ? .white : .white.opacity(0.42))
                        .frame(maxWidth: .infinity)
                        .frame(height: 54)
                        .background(hasChanges ? MimoTheme.panelStrong : .white.opacity(0.08), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                        .disabled(!hasChanges)
                }
                .padding(.horizontal, MimoTheme.pagePadding)
                .padding(.bottom, 40)
            }
        }
        .navigationBarHidden(true)
        .onAppear {
            savedProfile = profile
            savedRemindersEnabled = remindersEnabled
            savedLanguage = language
        }
    }

    private func profileField(_ label: String, text: Binding<String>) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(label)
                .font(.subheadline.weight(.bold))
                .foregroundStyle(.white.opacity(0.62))
            TextField(label, text: text)
                .font(.headline)
                .foregroundStyle(.white)
                .padding(16)
                .background(MimoTheme.panel, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
    }

    private func settingRow(_ title: String, systemImage: String) -> some View {
        HStack {
            Image(systemName: systemImage)
            Text(title)
            Spacer()
            Image(systemName: "chevron.right")
                .font(.caption.weight(.bold))
                .foregroundStyle(.white.opacity(0.45))
        }
        .font(.headline.weight(.bold))
        .foregroundStyle(.white)
        .padding(16)
        .background(MimoTheme.panel, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
    }
}

#Preview("Profile") {
    NavigationStack {
        ProfileView(profile: .constant(MimoProfile()))
    }
}

private struct BorderedToggle: View {
    @Binding var isOn: Bool

    var body: some View {
        Button {
            withAnimation(.easeInOut(duration: 0.18)) {
                isOn.toggle()
            }
        } label: {
            HStack {
                if isOn {
                    Spacer(minLength: 0)
                }
                Circle()
                    .fill(isOn ? .white : .white.opacity(0.50))
                    .frame(width: 20, height: 20)
                if !isOn {
                    Spacer(minLength: 0)
                }
            }
            .padding(.horizontal, 7)
            .frame(width: 70, height: 34)
            .background(isOn ? .white.opacity(0.18) : .clear, in: Capsule())
            .overlay {
                Capsule()
                    .stroke(.white.opacity(isOn ? 0.78 : 0.42), lineWidth: 1.6)
            }
        }
        .buttonStyle(.plain)
    }
}
