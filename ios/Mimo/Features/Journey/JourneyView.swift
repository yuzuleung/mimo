import SwiftUI

struct JourneyView: View {
    @State private var selectedEntries: [MimoEntry] = []
    @State private var selectedYear = 2026
    @State private var selectedMonth = 8

    var body: some View {
        ZStack(alignment: .bottom) {
            MimoTheme.background.ignoresSafeArea()
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    MimoPageHeader(title: MimoCopy.journeyTitle, subtitle: "点一天，看看当时记了什么。")
                    monthPicker
                    ForEach(0..<3, id: \.self) { offset in
                        monthSection(offset: offset)
                    }
                        .padding(.bottom, selectedEntries.isEmpty ? 40 : 220)
                }
            }

            if !selectedEntries.isEmpty {
                selectedSheet
                    .transition(.move(edge: .bottom).combined(with: .opacity))
            }
        }
        .navigationBarHidden(true)
    }

    private var monthPicker: some View {
        HStack(spacing: 12) {
            Menu {
                ForEach(monthOptions.indices, id: \.self) { index in
                    let option = monthOptions[index]
                    Button(monthTitle(year: option.year, month: option.month)) {
                        selectedYear = option.year
                        selectedMonth = option.month
                        selectedEntries = []
                    }
                }
            } label: {
                pickerLabel(monthTitle(year: selectedYear, month: selectedMonth))
            }
            Spacer()
        }
        .padding(.horizontal, MimoTheme.pagePadding)
        .padding(.top, 2)
    }

    private func pickerLabel(_ text: String) -> some View {
        HStack(spacing: 6) {
            Text(text)
            Image(systemName: "chevron.down")
                .font(.caption.weight(.bold))
        }
        .font(.headline.weight(.bold))
        .foregroundStyle(.white)
        .padding(.horizontal, 14)
        .padding(.vertical, 9)
        .background(.white.opacity(0.10), in: Capsule())
    }

    private func monthSection(offset: Int) -> some View {
        let display = displayMonth(offset: offset)
        let entries = monthEntries(offset: offset)

        return VStack(alignment: .leading, spacing: 16) {
            Text(monthTitle(year: display.year, month: display.month))
                .font(.title2.weight(.bold))
                .foregroundStyle(.white)
                .padding(.horizontal, 24)

            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 7), spacing: 14) {
                ForEach(entries.indices, id: \.self) { index in
                    let dayEntries = entriesForDay(index, in: entries)
                    let entry = dayEntries[0]
                    Button {
                        withAnimation(.easeInOut(duration: 0.22)) {
                            selectedEntries = entry.score > 0 ? dayEntries : []
                        }
                    } label: {
                        dayCell(index: index, entry: entry, entries: dayEntries)
                    }
                }
            }
            .padding(.horizontal, 18)
        }
    }

    private func dayCell(index: Int, entry: MimoEntry, entries: [MimoEntry]) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            VStack(spacing: 5) {
                Text("\(index + 1)")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(.white.opacity(0.75))
                ZStack {
                    Circle().fill(entry.score > 0 ? entry.mood.color : .clear)
                    if entry.score > 0 {
                        Image(entry.mood.assetName).resizable().scaledToFit().padding(5)
                        if entries.count > 1 {
                            stackedEntryIcon(entries[1])
                        }
                    }
                }
                .frame(width: CGFloat(26 + max(0, entry.score - 40) / 6), height: CGFloat(26 + max(0, entry.score - 40) / 6))
            }
            .frame(height: 62)
        }
    }

    private var selectedSheet: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack {
                Text(selectedEntries.first?.date ?? "")
                    .font(.title3.weight(.bold))
                Spacer()
                Button {
                    withAnimation(.easeInOut(duration: 0.18)) {
                        selectedEntries = []
                    }
                } label: {
                    Image(systemName: "xmark")
                        .font(.caption.weight(.bold))
                        .padding(8)
                        .background(.white.opacity(0.10), in: Circle())
                }
            }

            ForEach(selectedEntries) { entry in
                HStack {
                    ZStack {
                        Circle()
                            .fill(entry.mood.color)
                        Image(entry.mood.assetName)
                            .resizable()
                            .scaledToFit()
                            .padding(7)
                    }
                    .frame(width: 38, height: 38)
                    VStack(alignment: .leading, spacing: 5) {
                        Text("\(entry.mood.rawValue) · 能量\(entry.energy.rawValue) · \(entry.time)")
                            .font(.headline.weight(.bold))
                        Text(entry.activities.joined(separator: " / "))
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(.white.opacity(0.70))
                        if let note = entry.note {
                            Text(note)
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(.white.opacity(0.86))
                        }
                    }
                }
            }
        }
        .foregroundStyle(.white)
        .padding(20)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
        .padding(.horizontal, 18)
        .padding(.bottom, 12)
    }

    private var monthOptions: [(year: Int, month: Int)] {
        [2026, 2025, 2024].flatMap { year in
            (1...12).map { month in (year, month) }
        }
    }

    private func monthTitle(year: Int, month: Int) -> String {
        String(format: "%d年%d月", year, month)
    }

    private func displayMonth(offset: Int) -> (year: Int, month: Int) {
        let absoluteMonth = selectedYear * 12 + selectedMonth - 1 + offset
        return (absoluteMonth / 12, absoluteMonth % 12 + 1)
    }

    private func monthEntries(offset: Int) -> [MimoEntry] {
        let display = displayMonth(offset: offset)
        let dataOffset = ((selectedMonth - 1 + offset) % 6) * 30
        return Array(MockData.monthEntries.dropFirst(dataOffset).prefix(30)).enumerated().map { index, source in
            var entry = source
            entry.date = "\(display.month)/\(index + 1)"
            return entry
        }
    }

    private func entriesForDay(_ index: Int, in entries: [MimoEntry]) -> [MimoEntry] {
        let entry = entries[index]
        guard entry.score > 0 else { return [entry] }
        if index % 9 == 0 {
            var second = MockData.entries[(index + 2) % MockData.entries.count]
            second.date = entry.date
            second.time = "21:05"
            return [entry, second]
        }
        return [entry]
    }

    private func stackedEntryIcon(_ entry: MimoEntry) -> some View {
        Circle()
            .fill(entry.mood.color)
            .frame(width: 25, height: 25)
            .offset(x: 15, y: -13)
            .overlay {
                Image(entry.mood.assetName)
                    .resizable()
                    .scaledToFit()
                    .padding(5)
                    .frame(width: 25, height: 25)
                    .offset(x: 15, y: -13)
            }
    }
}

#Preview("Journey") {
    NavigationStack {
        JourneyView()
    }
}
