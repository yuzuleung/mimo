"use client";

import { useMemo, useState } from "react";

type View = "today" | "journey" | "ai" | "insight" | "profile";
type CheckStep = "mood" | "energy" | "activity" | "note" | "done";
type Energy = "低" | "中" | "高";

type Mood = {
  label: string;
  tone: string;
  icon: string;
};

type Entry = {
  day: string;
  date: string;
  mood: string;
  energy: Energy;
  time: string;
  activities: string[];
  note?: string;
  score: number;
  color: string;
  icon: string;
};

const dailyQuotes = [
  "今天也不用一次想清楚全部。先留下这一刻，就已经很好了。",
  "情绪不是任务。你只需要轻轻看见它。",
  "慢一点也没关系，Mimo 会陪你把线索留住。",
  "记录不是为了表现得更好，而是为了更了解自己。",
];

const moods: Mood[] = [
  { label: "很好", tone: "#93c76b", icon: "/moodImg/moodImg_1.png" },
  { label: "开心", tone: "#08a991", icon: "/moodImg/moodImg_2.png" },
  { label: "平静", tone: "#5a6b7a", icon: "/moodImg/moodImg_3.png" },
  { label: "普通", tone: "#a08f86", icon: "/moodImg/moodImg_4.png" },
  { label: "疲惫", tone: "#9a6a62", icon: "/moodImg/moodImg_5.png" },
  { label: "低落", tone: "#ef9189", icon: "/moodImg/moodImg_6.png" },
  { label: "很差", tone: "#343c47", icon: "/moodImg/moodImg_7.png" },
];

const activityGroups = [
  {
    label: "生活",
    items: ["运动", "散步", "朋友", "家人", "独处", "购物", "甜食", "影视", "游戏", "摄影", "睡眠", "其他"],
  },
  {
    label: "工作",
    items: ["工作", "学习", "通勤", "加班", "会议", "作业", "截止日", "复习", "打工", "项目", "面试", "整理"],
  },
  {
    label: "天气",
    items: ["晴天", "阴天", "下雨", "闷热", "寒冷", "大风", "潮湿", "日落", "早起", "晚睡", "外出", "在家"],
  },
];

const mockEntries: Entry[] = [
  { day: "一", date: "8/10", mood: "平静", energy: "中", time: "20:18", activities: ["工作", "散步"], note: "晚饭后走了一小段路。", score: 67, color: "#5a6b7a", icon: "/moodImg/moodImg_3.png" },
  { day: "二", date: "8/11", mood: "开心", energy: "高", time: "16:42", activities: ["学习", "摄影", "朋友"], score: 82, color: "#08a991", icon: "/moodImg/moodImg_2.png" },
  { day: "三", date: "8/12", mood: "普通", energy: "中", time: "21:07", activities: ["工作", "通勤"], score: 56, color: "#a08f86", icon: "/moodImg/moodImg_4.png" },
  { day: "四", date: "8/13", mood: "疲惫", energy: "低", time: "23:38", activities: ["加班", "通勤"], note: "有点晚了，先睡。", score: 39, color: "#9a6a62", icon: "/moodImg/moodImg_5.png" },
  { day: "五", date: "8/14", mood: "低落", energy: "低", time: "22:14", activities: ["加班", "晚睡"], score: 32, color: "#ef9189", icon: "/moodImg/moodImg_6.png" },
  { day: "六", date: "8/15", mood: "平静", energy: "中", time: "12:26", activities: ["散步", "购物"], score: 70, color: "#5a6b7a", icon: "/moodImg/moodImg_3.png" },
  { day: "日", date: "8/16", mood: "很好", energy: "高", time: "15:44", activities: ["摄影", "朋友", "运动"], score: 88, color: "#93c76b", icon: "/moodImg/moodImg_1.png" },
];

const monthEntries = Array.from({ length: 180 }, (_, index) => {
  const base = mockEntries[index % mockEntries.length];
  const empty = index % 13 === 0;
  return {
    ...base,
    date: `${Math.floor(index / 30) + 3}/${(index % 30) + 1}`,
    score: empty ? 0 : Math.max(24, Math.min(92, base.score + ((index % 5) - 2) * 5)),
    color: empty ? "transparent" : base.color,
  };
});

const currentTime = "18:42";

export default function Home() {
  const [onboarded, setOnboarded] = useState(false);
  const [dontShowOnboarding, setDontShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [showDailyQuote, setShowDailyQuote] = useState(true);
  const [view, setView] = useState<View>("today");
  const [isChecking, setIsChecking] = useState(false);
  const [step, setStep] = useState<CheckStep>("mood");
  const [selectedMood, setSelectedMood] = useState("平静");
  const [energy, setEnergy] = useState<Energy>("中");
  const [activeActivityGroup, setActiveActivityGroup] = useState("生活");
  const [selectedActivities, setSelectedActivities] = useState<string[]>(["工作"]);
  const [note, setNote] = useState("");
  const [recordedToday, setRecordedToday] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(mockEntries[6]);
  const [insightMode, setInsightMode] = useState<"week" | "month">("week");
  const [journeyExpanded, setJourneyExpanded] = useState(false);
  const [profile, setProfile] = useState({
    nickname: "Yuzu",
    age: "22",
    gender: "",
    mbti: "",
    height: "",
    weight: "",
    job: "",
    interests: "",
  });

  const moodMeta = moods.find((mood) => mood.label === selectedMood) ?? moods[2];
  const energyIcon =
    energy === "高" ? "/moodImg/moodImg_1.png" : energy === "中" ? "/moodImg/moodImg_3.png" : "/moodImg/moodImg_6.png";
  const quote = dailyQuotes[new Date().getDate() % dailyQuotes.length];

  const currentEntry = useMemo<Entry>(
    () => ({
      day: "今",
      date: "8/19",
      mood: selectedMood,
      energy,
      time: currentTime,
      activities: selectedActivities,
      note,
      score: energy === "高" ? 84 : energy === "低" ? 42 : 66,
      color: moodMeta.tone,
      icon: moodMeta.icon,
    }),
    [energy, moodMeta.icon, moodMeta.tone, note, selectedActivities, selectedMood],
  );

  function enterApp() {
    setOnboarded(true);
    if (dontShowOnboarding) setOnboardingStep(0);
  }

  function startCheckin() {
    setIsChecking(true);
    setStep("mood");
  }

  function finishCheckin() {
    setRecordedToday(true);
    setStep("done");
  }

  function closeCheckin(nextView: View = "today") {
    setIsChecking(false);
    setView(nextView);
  }

  function toggleActivity(activity: string) {
    setSelectedActivities((items) =>
      items.includes(activity)
        ? items.filter((item) => item !== activity)
        : [...items, activity],
    );
  }

  if (!onboarded && !dontShowOnboarding) {
    const slides = [
      "嗨，我是 Mimo。每天几秒，把此刻的颜色留下来。",
      "我会陪你慢慢看见，情绪和生活之间可能出现的倾向。",
      "不是诊断，也不打分。只是一个你愿意回来一下的小空间。",
    ];

    return (
      <main className="app-shell tutorial">
        <section className="tutorial-slide">
          <div className="top-dashes">
            {[0, 1, 2].map((item) => (
              <span className={item === onboardingStep ? "active" : ""} key={item} />
            ))}
          </div>
          <img className="tutorial-cat" src="/moodImg/moodImg_1.png" alt="Mimo" />
          <h1>{slides[onboardingStep]}</h1>
          <p>记录很轻，洞察很深。</p>
          <label className="dont-show">
            <input
              checked={dontShowOnboarding}
              onChange={(event) => setDontShowOnboarding(event.target.checked)}
              type="checkbox"
            />
            以后不再显示
          </label>
          <div className="tutorial-bottom">
            <button
              onClick={() =>
                onboardingStep === 2
                  ? enterApp()
                  : setOnboardingStep((item) => item + 1)
              }
            >
              {onboardingStep === 2 ? "开始使用" : "继续"}
              <span>→</span>
            </button>
            <button className="skip" onClick={enterApp}>
              跳过介绍
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="phone-stage">
        {showDailyQuote && (
          <DailyQuote quote={quote} onClose={() => setShowDailyQuote(false)} />
        )}
        {view === "today" && (
          <Today startCheckin={startCheckin} />
        )}
        {view === "journey" && (
          <Journey
            expanded={journeyExpanded}
            selectedEntry={selectedEntry}
            setExpanded={setJourneyExpanded}
            setSelectedEntry={setSelectedEntry}
          />
        )}
        {view === "ai" && <AiChat />}
        {view === "insight" && (
          <Insight insightMode={insightMode} setInsightMode={setInsightMode} />
        )}
        {view === "profile" && (
          <Profile profile={profile} setProfile={setProfile} />
        )}
        <BottomNav setView={setView} startCheckin={startCheckin} view={view} />
        {isChecking && (
          <CheckinFlow
            activeActivityGroup={activeActivityGroup}
            closeCheckin={closeCheckin}
            currentEntry={currentEntry}
            energy={energy}
            energyIcon={energyIcon}
            finishCheckin={finishCheckin}
            moodMeta={moodMeta}
            note={note}
            selectedActivities={selectedActivities}
            selectedMood={selectedMood}
            setActiveActivityGroup={setActiveActivityGroup}
            setEnergy={setEnergy}
            setNote={setNote}
            setSelectedMood={setSelectedMood}
            setStep={setStep}
            step={step}
            toggleActivity={toggleActivity}
          />
        )}
      </div>
    </main>
  );
}

function DailyQuote({ onClose, quote }: { onClose: () => void; quote: string }) {
  return (
    <div className="daily-overlay">
      <section className="daily-card">
        <img src="/moodImg/moodImg_1.png" alt="" />
        <p>{quote}</p>
        <button onClick={onClose}>今天先这样</button>
      </section>
    </div>
  );
}

function Today({ startCheckin }: { startCheckin: () => void }) {
  return (
    <section className="screen today-minimal">
      <a
        aria-label="View project case study"
        className="project-link today-prd"
        href="/prd"
        target="_blank"
        rel="noreferrer"
      >
        PRD
      </a>
      <button className="today-add" onClick={startCheckin} aria-label="添加今天的心情">
        <img src="/moodImg/moodImg_1.png" alt="Mimo" />
        <span>＋</span>
      </button>
    </section>
  );
}

function CheckinFlow({
  activeActivityGroup,
  closeCheckin,
  currentEntry,
  energy,
  energyIcon,
  finishCheckin,
  moodMeta,
  note,
  selectedActivities,
  selectedMood,
  setActiveActivityGroup,
  setEnergy,
  setNote,
  setSelectedMood,
  setStep,
  step,
  toggleActivity,
}: {
  activeActivityGroup: string;
  closeCheckin: (view?: View) => void;
  currentEntry: Entry;
  energy: Energy;
  energyIcon: string;
  finishCheckin: () => void;
  moodMeta: Mood;
  note: string;
  selectedActivities: string[];
  selectedMood: string;
  setActiveActivityGroup: (group: string) => void;
  setEnergy: (energy: Energy) => void;
  setNote: (note: string) => void;
  setSelectedMood: (mood: string) => void;
  setStep: (step: CheckStep) => void;
  step: CheckStep;
  toggleActivity: (activity: string) => void;
}) {
  const order: CheckStep[] = ["mood", "energy", "activity", "note"];
  const currentIndex = step === "done" ? 3 : order.indexOf(step);

  function nextStep() {
    if (step === "mood") setStep("energy");
    if (step === "energy") setStep("activity");
    if (step === "activity") setStep("note");
    if (step === "note") finishCheckin();
  }

  return (
    <div
      className={`check-screen energy-${energy}`}
      style={{ "--mood-bg": moodMeta.tone } as React.CSSProperties}
    >
      <div className="check-chrome">
        <button className="x-button" onClick={() => closeCheckin()}>
          ×
        </button>
        <div className="dash-progress">
          {order.map((item, index) => (
            <button
              aria-label={`go to ${item}`}
              className={index === currentIndex ? "active" : ""}
              key={item}
              onClick={() => setStep(item)}
            />
          ))}
        </div>
        {step === "done" ? (
          <button className="checkmark" onClick={() => closeCheckin("today")}>
            ✓
          </button>
        ) : (
          <button className="arrow-button" onClick={nextStep}>
            →
          </button>
        )}
      </div>

      {step !== "done" && (
        <header className="check-question">
          <p>{step === "note" ? `${currentTime} · 可修改` : "周三 2026年8月19日 18:42"}</p>
          <h1>
            {step === "mood" && "现在的心情怎么样？"}
            {step === "energy" && "现在的能量怎么样？"}
            {step === "activity" && "今天主要发生了什么？"}
            {step === "note" && "想再留下一点什么吗？"}
          </h1>
        </header>
      )}

      {step === "mood" && (
        <div className="mood-stage clean">
          <img className="selected-mood-img" src={moodMeta.icon} alt={moodMeta.label} />
          <div className="mood-numbers">
            {moods.map((mood, index) => (
              <button
                className={selectedMood === mood.label ? "active" : ""}
                key={mood.label}
                onClick={() => setSelectedMood(mood.label)}
              >
                <span>{index + 1}</span>
                <img src={mood.icon} alt="" />
                <i style={{ background: mood.tone }} />
                <b>{mood.label}</b>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "energy" && (
        <div className="energy-stage clean">
          <img className="selected-mood-img" src={energyIcon} alt={energy} />
          <div className="energy-pills">
            {(["低", "中", "高"] as const).map((item) => (
              <button
                className={energy === item ? "active" : ""}
                key={item}
                onClick={() => setEnergy(item)}
              >
                {item}
                <span>{item === "高" ? "明亮" : item === "中" ? "刚刚好" : "慢一点"}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "activity" && (
        <div className="activity-panel clean">
          <div className="activity-tabs">
            {activityGroups.map((group) => (
              <button
                className={activeActivityGroup === group.label ? "active" : ""}
                key={group.label}
                onClick={() => setActiveActivityGroup(group.label)}
              >
                {group.label}
              </button>
            ))}
          </div>
          <div className="activity-scroll">
            {activityGroups.map((group) => (
              <div className="activity-grid" key={group.label}>
                {group.items.map((activity) => (
                  <button
                    className={selectedActivities.includes(activity) ? "active" : ""}
                    key={activity}
                    onClick={() => toggleActivity(activity)}
                  >
                    <ActivityIcon label={activity} />
                    <span>{activity}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {step === "note" && (
        <div className="note-panel clean">
          <button>
            <span>＋</span> 添加照片 <i>□</i>
          </button>
          <button>
            <span>＋</span> 语音 <i>⌁</i>
          </button>
          <textarea
            onChange={(event) => setNote(event.target.value)}
            placeholder="＋ 写一句话..."
            value={note}
          />
          <button className="finish-now" onClick={finishCheckin}>
            完成
          </button>
          <button className="chat-option" onClick={() => closeCheckin("ai")}>
            完成，和 Mimo 聊聊
          </button>
        </div>
      )}

      {step === "done" && (
        <section className="done-stage">
          <img className="done-cat" src={moodMeta.icon} alt="" />
          <h1>今天的这一刻，已经留下来了。</h1>
          <p>
            {currentEntry.mood} · 能量{currentEntry.energy} ·{" "}
            {currentEntry.activities.join(" / ")} · {currentEntry.time}
          </p>
          <div className="done-actions">
            <button onClick={() => closeCheckin("today")}>回到 Today</button>
            <button onClick={() => closeCheckin("ai")}>和 Mimo 说说</button>
          </div>
        </section>
      )}
    </div>
  );
}

function Journey({
  expanded,
  selectedEntry,
  setExpanded,
  setSelectedEntry,
}: {
  expanded: boolean;
  selectedEntry: Entry | null;
  setExpanded: (expanded: boolean) => void;
  selectedEntry: Entry | null;
  setSelectedEntry: (entry: Entry | null) => void;
}) {
  const visible = monthEntries.slice(0, expanded ? 180 : 90);
  return (
    <section className="screen journey-screen clean-page">
      <PageHeader title="情绪轨迹。点一个日期，就能看见那天的颜色。" />
      <div className="journey-months">
        {[0, 1, 2, 3, 4, 5].slice(0, expanded ? 6 : 3).map((monthIndex) => (
          <section className="journey-month" key={monthIndex}>
            <h2>2026年{8 - monthIndex}月</h2>
            <div className="cat-calendar">
              {visible.slice(monthIndex * 30, monthIndex * 30 + 30).map((entry, index) => (
                <button
                  key={`${monthIndex}-${index}`}
                  onClick={() => setSelectedEntry(entry.score > 0 ? entry : null)}
                >
                  <span>{index + 1}</span>
                  {entry.score > 0 && (
                    <i style={{ background: entry.color }}>
                      <img src={entry.icon} alt="" />
                    </i>
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <button className="more-button" onClick={() => setExpanded(true)}>
        {expanded ? "已显示6个月" : "查看更多"}
      </button>
      <div className="journey-sheet">
        {selectedEntry ? (
          <>
            <span className="entry-dot" style={{ background: selectedEntry.color }} />
            <h2>{selectedEntry.date} · {selectedEntry.mood}</h2>
            <p>
              能量{selectedEntry.energy} · {selectedEntry.time} ·{" "}
              {selectedEntry.activities.join(" / ")}
            </p>
            {selectedEntry.note && <strong>{selectedEntry.note}</strong>}
          </>
        ) : (
          <p>这一天还没有记录。</p>
        )}
      </div>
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
    <section className="screen insight-screen clean-page">
      <PageHeader title="我会只给你一点点线索，不急着下结论。" />
      <div className="range-switch">
        <button className={insightMode === "week" ? "active" : ""} onClick={() => setInsightMode("week")}>
          过去7日
        </button>
        <button className={insightMode === "month" ? "active" : ""} onClick={() => setInsightMode("month")}>
          本月
        </button>
      </div>
      {insightMode === "week" ? <WeeklyInsight /> : <MonthlyInsight />}
    </section>
  );
}

function WeeklyInsight() {
  return (
    <div className="insight-stack">
      <section className="weekly-chart">
        <h2>7日情绪图</h2>
        <div>
          {mockEntries.map((entry) => (
            <span key={entry.date}>
              <i style={{ height: `${40 + entry.score * 0.65}px`, background: entry.color }}>
                <img src={entry.icon} alt="" />
              </i>
              <b>{entry.day}</b>
            </span>
          ))}
        </div>
      </section>
      <InsightTile color="#93c76b" icon="/moodImg/moodImg_1.png" title="情绪高点">
        周日。摄影、朋友、运动之后，你更容易记录明亮状态。
      </InsightTile>
      <InsightTile color="#9a6a62" icon="/moodImg/moodImg_5.png" title="情绪低点">
        周五。连续加班后的晚上，疲惫状态出现得更多。这只是同时出现的倾向。
      </InsightTile>
      <InsightTile color="#08a991" icon="/moodImg/moodImg_3.png" title="AI Insight">
        有散步记录的日子，你更容易记录“平静”。它可能是一个恢复线索。
      </InsightTile>
    </div>
  );
}

function MonthlyInsight() {
  return (
    <div className="insight-stack">
      <section className="month-color-card">
        <h2>月度情绪色图</h2>
        <div>
          {monthEntries.slice(0, 28).map((entry, index) => (
            <span
              key={index}
              style={{
                background: entry.score > 0 ? entry.color : "rgba(255,255,255,.16)",
              }}
            >
              {entry.score > 0 && <img src={entry.icon} alt="" />}
            </span>
          ))}
        </div>
      </section>
      <InsightTile color="#5a6b7a" icon="/moodImg/moodImg_3.png" title="AI月度总结">
        你不是一直低落，而是在高负荷之后更容易变暗。恢复线索正在慢慢变清楚。
      </InsightTile>
      <InsightTile color="#08a991" icon="/moodImg/moodImg_2.png" title="Recovery Pattern">
        散步、摄影、朋友交流之后，平静或开心可能更常出现。
      </InsightTile>
      <InsightTile color="#9a6a62" icon="/moodImg/moodImg_5.png" title="Stress Pattern">
        连续加班和深夜记录同时出现时，低能量更多，可以继续观察。
      </InsightTile>
    </div>
  );
}

function AiChat() {
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section className="screen ai-screen clean-page">
      <PageHeader title="想说什么都可以，我先听。" />
      <div className="chat-stack">
        <ChatBubble from="user">今天下班后有点空，但说不上来为什么。</ChatBubble>
        <ChatBubble from="ai">
          听起来像是身体停下来了，但情绪还没有完全跟上。要不要把“下班后有点空”留进今天的记录？
        </ChatBubble>
        {confirming && (
          <div className="confirm-box">
            <p>确认加入今天的记录吗？</p>
            <button onClick={() => setConfirming(false)}>先不了</button>
            <button onClick={() => setSaved(true)}>确认</button>
          </div>
        )}
        {saved && <ChatBubble from="ai">好的，已加入今天记录。</ChatBubble>}
      </div>
      <div className="chat-input narrow">
        <textarea
          onChange={(event) => setDraft(event.target.value)}
          placeholder="写一点点..."
          value={draft}
        />
        <button onClick={() => setConfirming(true)}>加入</button>
        <button onClick={() => setDraft("")}>发送</button>
      </div>
    </section>
  );
}

function Profile({
  profile,
  setProfile,
}: {
  profile: Record<string, string>;
  setProfile: (profile: Record<string, string>) => void;
}) {
  const fields = [
    ["nickname", "昵称"],
    ["age", "年龄"],
    ["gender", "性别"],
    ["mbti", "MBTI"],
    ["height", "身高"],
    ["weight", "体重"],
    ["job", "职业"],
    ["interests", "兴趣"],
  ];
  return (
    <section className="screen profile-screen clean-page">
      <PageHeader title="Profile / Setting" />
      <div className="profile-form">
        {fields.map(([key, label]) => (
          <label key={key}>
            <span>{label}</span>
            <input
              value={profile[key] ?? ""}
              onChange={(event) => setProfile({ ...profile, [key]: event.target.value })}
              placeholder={label}
            />
          </label>
        ))}
      </div>
    </section>
  );
}

function PageHeader({ title }: { title: string }) {
  return (
    <header className="page-header-clean">
      <img src="/moodImg/moodImg_1.png" alt="Mimo" />
      <h1>{title}</h1>
    </header>
  );
}

function BottomNav({
  setView,
  startCheckin,
  view,
}: {
  setView: (view: View) => void;
  startCheckin: () => void;
  view: View;
}) {
  const tabs: { label: string; view?: View; icon: string; action?: () => void }[] = [
    { label: "Add", icon: "+", action: startCheckin },
    { label: "Journey", view: "journey", icon: "☾" },
    { label: "AI", view: "ai", icon: "AI" },
    { label: "Insight", view: "insight", icon: "▥" },
    { label: "Profile", view: "profile", icon: "○" },
  ];

  return (
    <nav className="mimo-nav five">
      {tabs.map((tab) => (
        <button
          className={tab.view && view === tab.view ? "active" : ""}
          key={tab.label}
          onClick={() => (tab.action ? tab.action() : tab.view && setView(tab.view))}
        >
          <span>{tab.icon}</span>
          <b>{tab.label}</b>
        </button>
      ))}
    </nav>
  );
}

function ActivityIcon({ label }: { label: string }) {
  const iconMap: Record<string, string> = {
    工作: "8", 学习: "9", 通勤: "3", 加班: "5", 会议: "8", 作业: "9", 截止日: "5", 复习: "9", 打工: "8", 项目: "4", 面试: "2", 整理: "3",
    运动: "1", 散步: "2", 朋友: "4", 家人: "1", 独处: "6", 购物: "8", 甜食: "2", 影视: "9", 游戏: "7", 摄影: "3", 睡眠: "5", 其他: "4",
    晴天: "1", 阴天: "4", 下雨: "6", 闷热: "5", 寒冷: "7", 大风: "3", 潮湿: "6", 日落: "2", 早起: "1", 晚睡: "5", 外出: "2", 在家: "3",
  };
  return (
    <i>
      <img src={`/moodImg/moodImg_${iconMap[label] ?? "1"}.png`} alt="" />
    </i>
  );
}

function InsightTile({
  children,
  color,
  icon,
  title,
}: {
  children: React.ReactNode;
  color: string;
  icon: string;
  title: string;
}) {
  return (
    <section className="insight-tile clean" style={{ "--tile": color } as React.CSSProperties}>
      <img src={icon} alt="" />
      <h2>{title}</h2>
      <p>{children}</p>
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
    <div className={`chat-bubble ${from}`}>
      <p>{children}</p>
    </div>
  );
}
