"use client";

import { useMemo, useState } from "react";

type View = "today" | "journey" | "insight" | "ai";
type CheckStep = "mood" | "energy" | "activity" | "time" | "note" | "done";

type Entry = {
  day: string;
  date: string;
  mood: string;
  energy: "高" | "中" | "低";
  time: string;
  activities: string[];
  note?: string;
  photo?: string;
  score: number;
  color: string;
};

const moods = [
  { label: "很好", tone: "#ffb14a", shape: "glow" },
  { label: "开心", tone: "#ffd36e", shape: "sun" },
  { label: "平静", tone: "#7fd5c7", shape: "wave" },
  { label: "普通", tone: "#b7c4d8", shape: "dot" },
  { label: "疲惫", tone: "#9aa7ef", shape: "moon" },
  { label: "低落", tone: "#7f98c7", shape: "rain" },
  { label: "很差", tone: "#6f7896", shape: "heavy" },
];

const activities = [
  "工作",
  "学习",
  "通勤",
  "加班",
  "运动",
  "散步",
  "朋友",
  "家人",
  "独处",
  "购物",
  "甜食",
  "视频",
  "游戏",
  "摄影",
  "睡觉",
  "其他",
];

const mockEntries: Entry[] = [
  {
    day: "一",
    date: "8/10",
    mood: "平静",
    energy: "中",
    time: "晚上",
    activities: ["工作", "散步", "视频"],
    note: "晚饭后走了一小段路，脑子安静了一点。",
    score: 67,
    color: "#7fd5c7",
  },
  {
    day: "二",
    date: "8/11",
    mood: "开心",
    energy: "高",
    time: "下午",
    activities: ["学习", "摄影", "朋友"],
    score: 82,
    color: "#ffd36e",
  },
  {
    day: "三",
    date: "8/12",
    mood: "普通",
    energy: "中",
    time: "晚上",
    activities: ["工作", "通勤", "甜食"],
    score: 56,
    color: "#b7c4d8",
  },
  {
    day: "四",
    date: "8/13",
    mood: "疲惫",
    energy: "低",
    time: "深夜",
    activities: ["加班", "通勤", "独处"],
    note: "有点晚了，先睡。",
    score: 39,
    color: "#9aa7ef",
  },
  {
    day: "五",
    date: "8/14",
    mood: "低落",
    energy: "低",
    time: "晚上",
    activities: ["加班", "视频", "睡觉"],
    score: 32,
    color: "#7f98c7",
  },
  {
    day: "六",
    date: "8/15",
    mood: "平静",
    energy: "中",
    time: "中午",
    activities: ["散步", "购物", "家人"],
    score: 70,
    color: "#7fd5c7",
  },
  {
    day: "日",
    date: "8/16",
    mood: "很好",
    energy: "高",
    time: "下午",
    activities: ["摄影", "朋友", "运动"],
    photo: "soft field light",
    score: 88,
    color: "#ffb14a",
  },
];

const monthEntries = [
  ...mockEntries,
  { day: "一", score: 62, color: "#b7c4d8" },
  { day: "二", score: 74, color: "#7fd5c7" },
  { day: "三", score: 48, color: "#9aa7ef" },
  { day: "四", score: 42, color: "#7f98c7" },
  { day: "五", score: 64, color: "#b7c4d8" },
  { day: "六", score: 79, color: "#ffd36e" },
  { day: "日", score: 72, color: "#7fd5c7" },
  { day: "一", score: 58, color: "#b7c4d8" },
  { day: "二", score: 69, color: "#7fd5c7" },
  { day: "三", score: 53, color: "#b7c4d8" },
  { day: "四", score: 37, color: "#9aa7ef" },
  { day: "五", score: 45, color: "#7f98c7" },
  { day: "六", score: 76, color: "#ffd36e" },
  { day: "日", score: 84, color: "#ffb14a" },
  { day: "一", score: 61, color: "#b7c4d8" },
  { day: "二", score: 66, color: "#7fd5c7" },
  { day: "三", score: 59, color: "#b7c4d8" },
  { day: "四", score: 44, color: "#9aa7ef" },
  { day: "五", score: 52, color: "#b7c4d8" },
  { day: "六", score: 73, color: "#7fd5c7" },
  { day: "日", score: 86, color: "#ffb14a" },
];

const timeSlots = ["早上", "中午", "下午", "晚上", "深夜"];

export default function Home() {
  const [onboarded, setOnboarded] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [view, setView] = useState<View>("today");
  const [isChecking, setIsChecking] = useState(false);
  const [step, setStep] = useState<CheckStep>("mood");
  const [selectedMood, setSelectedMood] = useState("平静");
  const [energy, setEnergy] = useState<"高" | "中" | "低">("中");
  const [selectedActivities, setSelectedActivities] = useState<string[]>(["工作"]);
  const [selectedTime, setSelectedTime] = useState("晚上");
  const [note, setNote] = useState("");
  const [recordedToday, setRecordedToday] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<Entry>(mockEntries[6]);
  const [insightMode, setInsightMode] = useState<"week" | "month">("week");

  const moodMeta = moods.find((mood) => mood.label === selectedMood) ?? moods[2];
  const currentEntry = useMemo<Entry>(
    () => ({
      day: "今",
      date: "8/17",
      mood: selectedMood,
      energy,
      time: selectedTime,
      activities: selectedActivities,
      note,
      score: selectedMood === "很好" ? 86 : selectedMood === "疲惫" ? 42 : 68,
      color: moodMeta.tone,
    }),
    [energy, moodMeta.tone, note, selectedActivities, selectedMood, selectedTime],
  );

  function startCheckin() {
    setIsChecking(true);
    setStep("mood");
  }

  function finishCheckin() {
    setRecordedToday(true);
    setStep("done");
  }

  function closeCheckin() {
    setIsChecking(false);
    setView("today");
  }

  function toggleActivity(activity: string) {
    setSelectedActivities((items) =>
      items.includes(activity)
        ? items.filter((item) => item !== activity)
        : [...items, activity],
    );
  }

  if (!onboarded) {
    return (
      <main className="min-h-screen overflow-hidden bg-[#f9f7f1] text-[#26302f]">
        <div className="mx-auto flex min-h-screen max-w-[430px] flex-col px-6 py-8">
          <div className="flex justify-between text-sm text-[#74807d]">
            <span>Mimo</span>
            <span>{onboardingStep + 1}/3</span>
          </div>
          <section className="flex flex-1 flex-col justify-center">
            <div className="mb-10 flex justify-center">
              <Avatar mood={onboardingStep === 1 ? "curious" : "calm"} />
            </div>
            <div className="space-y-5">
              <p className="text-sm text-[#81908c]">记录很轻，洞察很深。</p>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-normal">
                {[
                  "每天几秒，留下此刻的状态。",
                  "AI 帮你看见长期变化。",
                  "不是诊断，只是更了解自己。",
                ][onboardingStep]}
              </h1>
              <p className="max-w-[300px] text-base leading-7 text-[#6d7976]">
                {[
                  "不用写长日记，也不用做测试。点几下，就能完成今天的情绪记录。",
                  "当记录慢慢累积，Mimo 会帮你观察情绪、能量、行为和时间之间可能出现的倾向。",
                  "它不会给你贴标签，也不做医疗判断。这里只是一个温和的个人回看空间。",
                ][onboardingStep]}
              </p>
            </div>
          </section>
          <div className="space-y-4 pb-3">
            <div className="flex gap-2">
              {[0, 1, 2].map((item) => (
                <span
                  className={`h-2 flex-1 rounded-full ${
                    item <= onboardingStep ? "bg-[#26302f]" : "bg-[#e0ddd2]"
                  }`}
                  key={item}
                />
              ))}
            </div>
            <button
              className="h-14 w-full rounded-full bg-[#26302f] text-base font-medium text-white shadow-[0_18px_45px_rgba(38,48,47,0.22)] transition active:scale-[0.98]"
              onClick={() =>
                onboardingStep === 2
                  ? setOnboarded(true)
                  : setOnboardingStep((item) => item + 1)
              }
            >
              {onboardingStep === 2 ? "进入 Mimo" : "继续"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f9f7f1] text-[#26302f]">
      <div className="mx-auto min-h-screen max-w-[430px] bg-[radial-gradient(circle_at_20%_0%,#f7dca8_0,transparent_28%),radial-gradient(circle_at_95%_18%,#b8e4dc_0,transparent_25%),#f9f7f1]">
        <div className="min-h-screen px-5 pb-28 pt-5">
          {view === "today" && (
            <Today
              recordedToday={recordedToday}
              startCheckin={startCheckin}
              setView={setView}
            />
          )}
          {view === "journey" && (
            <Journey
              selectedEntry={selectedEntry}
              setSelectedEntry={setSelectedEntry}
            />
          )}
          {view === "insight" && (
            <Insight
              insightMode={insightMode}
              setInsightMode={setInsightMode}
            />
          )}
          {view === "ai" && <AiChat />}
        </div>
        <BottomNav view={view} setView={setView} />
        {isChecking && (
          <CheckinFlow
            currentEntry={currentEntry}
            energy={energy}
            finishCheckin={finishCheckin}
            moodMeta={moodMeta}
            note={note}
            selectedActivities={selectedActivities}
            selectedMood={selectedMood}
            selectedTime={selectedTime}
            setEnergy={setEnergy}
            setNote={setNote}
            setSelectedMood={setSelectedMood}
            setSelectedTime={setSelectedTime}
            step={step}
            closeCheckin={closeCheckin}
            setStep={setStep}
            toggleActivity={toggleActivity}
          />
        )}
      </div>
    </main>
  );
}

function Today({
  recordedToday,
  startCheckin,
  setView,
}: {
  recordedToday: boolean;
  startCheckin: () => void;
  setView: (view: View) => void;
}) {
  return (
    <section className="space-y-6">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#788782]">2026年8月17日 周一</p>
          <h1 className="mt-2 text-3xl font-semibold">晚上好，Yuzu</h1>
        </div>
        <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-[#73807d] shadow-sm">
          {recordedToday ? "已记录" : "未记录"}
        </span>
      </header>

      <div className="rounded-[32px] bg-white/72 p-5 shadow-[0_22px_70px_rgba(93,105,98,0.13)] backdrop-blur">
        <div className="flex items-center justify-between gap-5">
          <div className="space-y-3">
            <p className="text-sm text-[#75827f]">Mimo 正在等你的一点点信号</p>
            <h2 className="text-2xl font-semibold leading-tight">
              现在的你，是什么颜色？
            </h2>
          </div>
          <Avatar mood={recordedToday ? "happy" : "calm"} />
        </div>
        <button
          className="mt-6 h-14 w-full rounded-full bg-[#26302f] text-base font-medium text-white shadow-[0_18px_45px_rgba(38,48,47,0.24)] transition active:scale-[0.98]"
          onClick={startCheckin}
        >
          {recordedToday ? "再记录一次状态" : "记录现在的状态"}
        </button>
      </div>

      <section className="rounded-[28px] bg-white/60 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">最近7天</h2>
          <button
            className="text-sm text-[#557d73]"
            onClick={() => setView("journey")}
          >
            查看
          </button>
        </div>
        <TrendDots entries={mockEntries} />
      </section>

      <button
        className="flex w-full items-center justify-between rounded-[28px] bg-[#26302f] p-5 text-left text-white shadow-[0_20px_50px_rgba(38,48,47,0.22)] transition active:scale-[0.99]"
        onClick={() => setView("insight")}
      >
        <span>
          <span className="block text-sm text-white/62">Weekly Insight</span>
          <span className="mt-1 block text-lg font-semibold">
            本周有一些温柔的规律
          </span>
        </span>
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white/14">
          →
        </span>
      </button>
    </section>
  );
}

function CheckinFlow({
  closeCheckin,
  currentEntry,
  energy,
  finishCheckin,
  moodMeta,
  note,
  selectedActivities,
  selectedMood,
  selectedTime,
  setEnergy,
  setNote,
  setSelectedMood,
  setSelectedTime,
  setStep,
  step,
  toggleActivity,
}: {
  closeCheckin: () => void;
  currentEntry: Entry;
  energy: "高" | "中" | "低";
  finishCheckin: () => void;
  moodMeta: { label: string; tone: string; shape: string };
  note: string;
  selectedActivities: string[];
  selectedMood: string;
  selectedTime: string;
  setEnergy: (energy: "高" | "中" | "低") => void;
  setNote: (note: string) => void;
  setSelectedMood: (mood: string) => void;
  setSelectedTime: (time: string) => void;
  setStep: (step: CheckStep) => void;
  step: CheckStep;
  toggleActivity: (activity: string) => void;
}) {
  const order: CheckStep[] = ["mood", "energy", "activity", "time", "note"];
  const progress = step === "done" ? 100 : ((order.indexOf(step) + 1) / 5) * 100;

  return (
    <div className="fixed inset-0 z-20 bg-[#f9f7f1]">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col bg-[radial-gradient(circle_at_18%_8%,#f7dca8_0,transparent_28%),radial-gradient(circle_at_90%_18%,#b8e4dc_0,transparent_27%),#f9f7f1] px-5 py-5">
        <div className="flex items-center justify-between">
          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-lg"
            onClick={closeCheckin}
          >
            ×
          </button>
          <div className="h-2 w-36 overflow-hidden rounded-full bg-white/80">
            <div
              className="h-full rounded-full bg-[#26302f] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-10 text-right text-sm text-[#7b8783]">
            {step === "done" ? "OK" : `${order.indexOf(step) + 1}/5`}
          </span>
        </div>

        {step === "mood" && (
          <StepShell title="现在的心情怎么样？" subtitle="点一个最接近的颜色。">
            <div className="grid grid-cols-2 gap-3">
              {moods.map((mood) => (
                <button
                  className={`mood-card ${
                    selectedMood === mood.label ? "is-selected" : ""
                  }`}
                  key={mood.label}
                  onClick={() => setSelectedMood(mood.label)}
                  style={{ "--mood": mood.tone } as React.CSSProperties}
                >
                  <MoodOrb color={mood.tone} shape={mood.shape} />
                  <span>{mood.label}</span>
                </button>
              ))}
            </div>
            <PrimaryButton onClick={() => setStep("energy")}>下一步</PrimaryButton>
          </StepShell>
        )}

        {step === "energy" && (
          <StepShell title="现在的能量怎么样？" subtitle="不用精确，大概就好。">
            <div className="space-y-3">
              {(["高", "中", "低"] as const).map((item) => (
                <button
                  className={`energy-row ${energy === item ? "is-selected" : ""}`}
                  key={item}
                  onClick={() => setEnergy(item)}
                >
                  <span>{item}</span>
                  <span className="energy-meter">
                    {Array.from({ length: item === "高" ? 3 : item === "中" ? 2 : 1 }).map(
                      (_, index) => (
                        <i key={index} />
                      ),
                    )}
                  </span>
                </button>
              ))}
            </div>
            <PrimaryButton onClick={() => setStep("activity")}>继续</PrimaryButton>
          </StepShell>
        )}

        {step === "activity" && (
          <StepShell title="今天主要做了什么？" subtitle="可以多选，也可以只选一个。">
            <div className="grid grid-cols-3 gap-2">
              {activities.map((activity) => (
                <button
                  className={`tag-button ${
                    selectedActivities.includes(activity) ? "is-selected" : ""
                  }`}
                  key={activity}
                  onClick={() => toggleActivity(activity)}
                >
                  {activity}
                </button>
              ))}
            </div>
            <PrimaryButton onClick={() => setStep("time")}>继续</PrimaryButton>
          </StepShell>
        )}

        {step === "time" && (
          <StepShell title="这是一天里的什么时候？" subtitle="已自动记录当前时间，可调整。">
            <div className="rounded-[30px] bg-white/70 p-4">
              <div className="mb-5 text-center">
                <p className="text-sm text-[#76827f]">当前记录</p>
                <p className="mt-1 text-4xl font-semibold">{selectedTime}</p>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {timeSlots.map((time) => (
                  <button
                    className={`time-chip ${selectedTime === time ? "is-selected" : ""}`}
                    key={time}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <PrimaryButton onClick={() => setStep("note")}>继续</PrimaryButton>
          </StepShell>
        )}

        {step === "note" && (
          <StepShell title="想再留下一点什么吗？" subtitle="全部可选，直接完成也很好。">
            <textarea
              className="min-h-32 w-full resize-none rounded-[28px] border border-white/70 bg-white/72 p-5 text-base outline-none placeholder:text-[#a4aaa6] focus:border-[#7fd5c7]"
              onChange={(event) => setNote(event.target.value)}
              placeholder="写一句话..."
              value={note}
            />
            <div className="grid grid-cols-2 gap-3">
              {["添加照片", "语音", "和AI聊聊", "直接完成"].map((item) => (
                <button
                  className="rounded-2xl bg-white/70 px-4 py-4 text-sm text-[#52615e]"
                  key={item}
                  onClick={item === "直接完成" ? finishCheckin : undefined}
                >
                  {item}
                </button>
              ))}
            </div>
            <PrimaryButton onClick={finishCheckin}>完成记录</PrimaryButton>
          </StepShell>
        )}

        {step === "done" && (
          <section className="flex flex-1 flex-col justify-center space-y-7">
            <div className="mx-auto">
              <Avatar mood={energy === "低" ? "soft" : "happy"} tone={moodMeta.tone} />
            </div>
            <div className="rounded-[34px] bg-white/75 p-6 text-center shadow-[0_22px_70px_rgba(93,105,98,0.15)]">
              <MoodOrb color={moodMeta.tone} shape={moodMeta.shape} large />
              <h2 className="mt-5 text-3xl font-semibold">今天已被轻轻接住</h2>
              <p className="mx-auto mt-3 max-w-[290px] leading-7 text-[#66736f]">
                {energy === "低"
                  ? "今天看起来有点累。能记录下来已经很好了。"
                  : "这一刻已经留下来了。之后回看时，它会成为一个小小线索。"}
              </p>
              <div className="mt-5 rounded-3xl bg-[#f5f1e6] p-4 text-left text-sm text-[#65706d]">
                <p>
                  {currentEntry.mood} · 能量{currentEntry.energy} · {currentEntry.time}
                </p>
                <p className="mt-2">{currentEntry.activities.join(" / ")}</p>
              </div>
            </div>
            <PrimaryButton onClick={closeCheckin}>回到 Today</PrimaryButton>
          </section>
        )}
      </div>
    </div>
  );
}

function Journey({
  selectedEntry,
  setSelectedEntry,
}: {
  selectedEntry: Entry;
  setSelectedEntry: (entry: Entry) => void;
}) {
  return (
    <section className="space-y-5">
      <header>
        <p className="text-sm text-[#788782]">Journey</p>
        <h1 className="mt-2 text-3xl font-semibold">情绪星图</h1>
      </header>

      <div className="rounded-[32px] bg-white/70 p-5">
        <div className="grid grid-cols-7 gap-3">
          {monthEntries.map((entry, index) => (
            <button
              className="journey-dot"
              key={`${entry.day}-${index}`}
              onClick={() =>
                setSelectedEntry(mockEntries[index % mockEntries.length])
              }
              style={
                {
                  "--dot": entry.color,
                  "--size": `${18 + (entry.score / 100) * 18}px`,
                } as React.CSSProperties
              }
            >
              <span />
            </button>
          ))}
        </div>
      </div>

      <article className="rounded-[32px] bg-[#26302f] p-5 text-white shadow-[0_20px_60px_rgba(38,48,47,0.22)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/58">{selectedEntry.date}</p>
            <h2 className="mt-1 text-2xl font-semibold">{selectedEntry.mood}</h2>
          </div>
          <MoodOrb color={selectedEntry.color} shape="glow" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <InfoPill label="能量" value={selectedEntry.energy} />
          <InfoPill label="时间" value={selectedEntry.time} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedEntry.activities.map((activity) => (
            <span className="rounded-full bg-white/12 px-3 py-2 text-sm" key={activity}>
              {activity}
            </span>
          ))}
        </div>
        {selectedEntry.note && (
          <p className="mt-5 rounded-3xl bg-white/10 p-4 text-sm leading-6 text-white/78">
            {selectedEntry.note}
          </p>
        )}
      </article>
    </section>
  );
}

function Insight({
  insightMode,
  setInsightMode,
}: {
  insightMode: "week" | "month";
  setInsightMode: (mode: "week" | "month") => void;
}) {
  return (
    <section className="space-y-5">
      <header>
        <p className="text-sm text-[#788782]">Insight</p>
        <h1 className="mt-2 text-3xl font-semibold">温柔周报</h1>
      </header>

      <div className="grid grid-cols-2 rounded-full bg-white/62 p-1">
        {(["week", "month"] as const).map((mode) => (
          <button
            className={`h-11 rounded-full text-sm font-medium ${
              insightMode === mode ? "bg-[#26302f] text-white" : "text-[#68736f]"
            }`}
            key={mode}
            onClick={() => setInsightMode(mode)}
          >
            {mode === "week" ? "本周" : "本月"}
          </button>
        ))}
      </div>

      {insightMode === "week" ? <WeeklyInsight /> : <MonthlyInsight />}
    </section>
  );
}

function WeeklyInsight() {
  return (
    <div className="space-y-4">
      <section className="rounded-[32px] bg-white/75 p-5 shadow-[0_18px_60px_rgba(93,105,98,0.12)]">
        <p className="text-sm text-[#7a8581]">本周整体状态</p>
        <h2 className="mt-2 text-2xl font-semibold leading-tight">
          整体较稳定，但周四以后能量有所下降。
        </h2>
        <div className="mt-5">
          <TrendDots entries={mockEntries} />
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <InsightCard title="积极因素" items={["散步", "摄影", "朋友交流"]} />
        <InsightCard title="压力因素" items={["加班", "通勤", "深夜记录"]} dark />
      </div>

      <section className="rounded-[30px] bg-white/68 p-5">
        <h2 className="font-semibold">时间规律</h2>
        <p className="mt-3 leading-7 text-[#65716d]">
          晚上10点以后，低能量状态出现频率较高。这个倾向可以继续观察，尤其是连续加班后的晚上。
        </p>
      </section>

      <section className="rounded-[30px] bg-[#eaf6ef] p-5">
        <h2 className="font-semibold">AI Insight</h2>
        <p className="mt-3 leading-7 text-[#52645f]">
          最近一周，有散步记录的日子之后，你更容易记录“平静”状态。它可能只是一个小线索，不代表散步一定导致情绪变好，可以继续观察。
        </p>
      </section>

      <section className="rounded-[30px] bg-[#26302f] p-5 text-white">
        <p className="text-sm text-white/58">下周一个小建议</p>
        <p className="mt-2 text-lg leading-7">
          可以尝试选择一天，在晚饭后散步10分钟，看看状态是否有变化。
        </p>
      </section>
    </div>
  );
}

function MonthlyInsight() {
  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-[34px] bg-white/76 shadow-[0_18px_60px_rgba(93,105,98,0.12)]">
        <div className="h-36 bg-[linear-gradient(135deg,#f7dca8,#b8e4dc_54%,#aeb7f0)] p-5">
          <p className="text-sm text-[#53615d]">August Review</p>
          <h2 className="mt-2 text-3xl font-semibold">一份轻轻的个人月刊</h2>
        </div>
        <div className="p-5">
          <div className="mb-5 flex h-28 items-end gap-1">
            {monthEntries.slice(0, 24).map((entry, index) => (
              <span
                className="flex-1 rounded-full"
                key={index}
                style={{
                  height: `${28 + entry.score * 0.68}px`,
                  background: entry.color,
                }}
              />
            ))}
          </div>
          <p className="leading-7 text-[#65716d]">
            本月情绪波动多集中在工作日后半段；周末与摄影、朋友、散步同时出现时，状态记录更明亮。
          </p>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <MiniMetric label="情绪较好" value="周末下午" />
        <MiniMetric label="情绪较低" value="周四深夜" />
        <MiniMetric label="高频行为" value="工作 · 通勤" />
        <MiniMetric label="代表照片" value="周日外出" />
      </div>

      <section className="rounded-[30px] bg-white/68 p-5">
        <h2 className="font-semibold">Recovery Pattern</h2>
        <p className="mt-3 leading-7 text-[#65716d]">
          散步、摄影、与朋友见面之后，平静或开心状态出现频率可能更高。
        </p>
      </section>
      <section className="rounded-[30px] bg-white/68 p-5">
        <h2 className="font-semibold">Stress Pattern</h2>
        <p className="mt-3 leading-7 text-[#65716d]">
          连续加班和深夜记录同时出现时，低能量状态有明显倾向。可以先把它当作观察线索。
        </p>
      </section>
      <section className="rounded-[30px] bg-[#eaf6ef] p-5">
        <h2 className="font-semibold">AI月度总结</h2>
        <p className="mt-3 leading-7 text-[#52645f]">
          这个月你并不是一直低落，而是在高负荷之后更容易变暗。你已经记录到一些恢复线索：散步、摄影、朋友交流。下个月可以继续观察这些小动作是否稳定地帮你回到平静。
        </p>
      </section>
    </div>
  );
}

function AiChat() {
  const [draft, setDraft] = useState("");
  const [savedHint, setSavedHint] = useState(false);

  return (
    <section className="flex min-h-[calc(100vh-140px)] flex-col space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#788782]">AI</p>
          <h1 className="mt-2 text-3xl font-semibold">和 Mimo 说说</h1>
        </div>
        <Avatar mood="curious" small />
      </header>

      <div className="flex-1 space-y-3">
        <ChatBubble from="ai">
          我在。你可以只说一小句，我会帮你整理，不急着下结论。
        </ChatBubble>
        <ChatBubble from="user">
          今天下班后有点空，但说不上来是什么感觉。
        </ChatBubble>
        <ChatBubble from="ai">
          听起来像是身体停下来了，心还没有完全跟上。要不要把“下班后有点空”加入今天的记录？
        </ChatBubble>
        {savedHint && (
          <ChatBubble from="ai">已先放进草稿，保存前仍会等你确认。</ChatBubble>
        )}
      </div>

      <div className="rounded-[28px] bg-white/75 p-3 shadow-[0_18px_55px_rgba(93,105,98,0.12)]">
        <textarea
          className="min-h-20 w-full resize-none bg-transparent px-2 py-2 text-base outline-none placeholder:text-[#9fa8a4]"
          onChange={(event) => setDraft(event.target.value)}
          placeholder="随便说一点..."
          value={draft}
        />
        <div className="flex items-center justify-between">
          <button
            className="rounded-full bg-[#eaf6ef] px-4 py-2 text-sm text-[#52645f]"
            onClick={() => setSavedHint(true)}
          >
            加入今天记录
          </button>
          <button
            className="rounded-full bg-[#26302f] px-5 py-2 text-sm text-white"
            onClick={() => setDraft("")}
          >
            发送
          </button>
        </div>
      </div>
    </section>
  );
}

function BottomNav({
  setView,
  view,
}: {
  setView: (view: View) => void;
  view: View;
}) {
  const tabs: { label: string; view: View; mark: string }[] = [
    { label: "Today", view: "today", mark: "T" },
    { label: "Journey", view: "journey", mark: "J" },
    { label: "Insight", view: "insight", mark: "I" },
    { label: "AI", view: "ai", mark: "A" },
  ];
  return (
    <nav className="fixed bottom-4 left-1/2 z-10 grid w-[min(390px,calc(100%-28px))] -translate-x-1/2 grid-cols-4 rounded-full bg-[#26302f]/92 p-2 text-white shadow-[0_18px_60px_rgba(38,48,47,0.3)] backdrop-blur">
      {tabs.map((tab) => (
        <button
          className={`flex h-14 flex-col items-center justify-center gap-1 rounded-full text-xs transition ${
            view === tab.view ? "bg-white text-[#26302f]" : "text-white/62"
          }`}
          key={tab.view}
          onClick={() => setView(tab.view)}
        >
          <span className="text-sm font-semibold">{tab.mark}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

function StepShell({
  children,
  subtitle,
  title,
}: {
  children: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <section className="flex flex-1 flex-col justify-center gap-6 py-8">
      <div>
        <p className="text-sm text-[#7d8985]">{subtitle}</p>
        <h2 className="mt-2 text-balance text-3xl font-semibold leading-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function PrimaryButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="h-14 w-full rounded-full bg-[#26302f] text-base font-medium text-white shadow-[0_18px_45px_rgba(38,48,47,0.22)] transition active:scale-[0.98]"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Avatar({
  mood = "calm",
  small = false,
  tone = "#7fd5c7",
}: {
  mood?: "calm" | "happy" | "curious" | "soft";
  small?: boolean;
  tone?: string;
}) {
  return (
    <div
      className={`avatar ${small ? "is-small" : ""}`}
      style={{ "--avatar-tone": tone } as React.CSSProperties}
    >
      <span className="avatar-eye left" />
      <span className="avatar-eye right" />
      <span className={`avatar-mouth ${mood}`} />
      <span className="avatar-glow" />
    </div>
  );
}

function MoodOrb({
  color,
  large = false,
  shape,
}: {
  color: string;
  large?: boolean;
  shape: string;
}) {
  return (
    <span
      className={`mood-orb ${large ? "is-large" : ""} shape-${shape}`}
      style={{ "--orb": color } as React.CSSProperties}
    />
  );
}

function TrendDots({ entries }: { entries: Entry[] }) {
  return (
    <div className="flex items-end justify-between gap-2">
      {entries.map((entry) => (
        <div className="flex flex-1 flex-col items-center gap-2" key={entry.date}>
          <span
            className="w-full rounded-full"
            style={{
              height: `${28 + entry.score * 0.5}px`,
              background: `linear-gradient(180deg, ${entry.color}, rgba(255,255,255,.45))`,
            }}
          />
          <span className="text-xs text-[#7e8985]">{entry.day}</span>
        </div>
      ))}
    </div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl bg-white/10 p-4">
      <p className="text-white/48">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function InsightCard({
  dark = false,
  items,
  title,
}: {
  dark?: boolean;
  items: string[];
  title: string;
}) {
  return (
    <section
      className={`rounded-[28px] p-4 ${
        dark ? "bg-[#26302f] text-white" : "bg-white/70 text-[#26302f]"
      }`}
    >
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <p
            className={`rounded-full px-3 py-2 text-sm ${
              dark ? "bg-white/12" : "bg-[#f2eee3]"
            }`}
            key={item}
          >
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <section className="rounded-[26px] bg-white/70 p-4">
      <p className="text-sm text-[#7d8985]">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </section>
  );
}

function ChatBubble({
  children,
  from,
}: {
  children: React.ReactNode;
  from: "ai" | "user";
}) {
  return (
    <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[82%] rounded-[26px] px-4 py-3 leading-7 ${
          from === "user"
            ? "bg-[#26302f] text-white"
            : "bg-white/72 text-[#52615e]"
        }`}
      >
        {children}
      </p>
    </div>
  );
}
