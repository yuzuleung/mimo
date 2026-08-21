import SwiftUI

enum MimoTab: Hashable {
    case today
    case journey
    case ai
    case insight
    case profile
}

struct MimoRootView: View {
    @State private var onboarded = false
    @State private var showDailyQuote = true
    @State private var selectedTab: MimoTab = .today
    @State private var showingCheckIn = false
    @State private var recordedToday = false
    @State private var profile = MimoProfile()

    private var quote: String {
        MockData.dailyQuotes[Calendar.current.component(.day, from: Date()) % MockData.dailyQuotes.count]
    }

    var body: some View {
        Group {
            if onboarded {
                TabView(selection: $selectedTab) {
                    NavigationStack {
                        TodayView(recordedToday: recordedToday) {
                            showingCheckIn = true
                        }
                    }
                    .tabItem { Label("Record", systemImage: "plus") }
                    .tag(MimoTab.today)

                    NavigationStack {
                        InsightView()
                    }
                    .tabItem { Label("Insight", systemImage: "chart.bar") }
                    .tag(MimoTab.insight)

                    NavigationStack {
                        AIChatView()
                    }
                    .tabItem { Label("AI", systemImage: "sparkles") }
                    .tag(MimoTab.ai)

                    NavigationStack {
                        JourneyView()
                    }
                    .tabItem { Label("Journey", systemImage: "calendar") }
                    .tag(MimoTab.journey)

                    NavigationStack {
                        ProfileView(profile: $profile)
                    }
                    .tabItem { Label("Profile", systemImage: "person.crop.circle") }
                    .tag(MimoTab.profile)
                }
                .tint(.white)
                .background(MimoTheme.background)
                .fullScreenCover(isPresented: $showingCheckIn) {
                    CheckInView {
                        recordedToday = true
                        showingCheckIn = false
                    } openChat: {
                        recordedToday = true
                        showingCheckIn = false
                        selectedTab = .ai
                    } close: {
                        showingCheckIn = false
                    }
                }
                .overlay {
                    if showDailyQuote {
                        DailyQuoteView(quote: quote) {
                            withAnimation(.easeOut(duration: 0.25)) {
                                showDailyQuote = false
                            }
                        }
                        .transition(.opacity.combined(with: .scale(scale: 0.96)))
                    }
                }
            } else {
                OnboardingView {
                    withAnimation(.easeInOut(duration: 0.3)) {
                        onboarded = true
                    }
                }
            }
        }
    }
}

struct DailyQuoteView: View {
    let quote: String
    let close: () -> Void

    var body: some View {
        ZStack {
            Color(red: 0.16, green: 0.18, blue: 0.20)
                .opacity(0.62)
                .ignoresSafeArea()
                .onTapGesture(perform: close)
            VStack(spacing: 22) {
                CatIconView(size: 82)
                Text(quote)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)
                    .lineSpacing(5)
            }
            .frame(maxWidth: .infinity, minHeight: 230)
            .padding(30)
            .background(Color(red: 0.38, green: 0.45, blue: 0.51), in: RoundedRectangle(cornerRadius: 30, style: .continuous))
            .padding(.horizontal, 22)
            .onTapGesture(perform: close)
        }
    }
}

#Preview {
    MimoRootView()
}
