import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Mimo PRD / Product Case Study",
  description:
    "Mimo is a low-effort mood tracking and AI long-term insight mobile app prototype.",
};

const moodColors = [
  { name: "很好", color: "#93c76b" },
  { name: "开心", color: "#08a991" },
  { name: "平静", color: "#5a6b7a" },
  { name: "普通", color: "#a08f86" },
  { name: "疲惫", color: "#9a6a62" },
  { name: "低落", color: "#ef9189" },
  { name: "很差", color: "#343c47" },
];

const backgroundPoints = [
  "现代人的生活节奏越来越快。工作、升学、人际关系、家庭、通勤以及对未来的不确定性，使很多人长期处在压力之中。",
  "但人往往很难准确意识到自己的状态是从什么时候开始变差的，也很难发现“什么事情容易让自己疲惫”“什么行为能够让自己恢复”。",
  "尤其是在忙碌的时候，人通常没有精力每天写长篇日记，也不会主动回顾过去几周甚至几个月的情绪变化。",
  "因此，我希望设计一款能够以较低输入负担持续记录情绪，并利用AI整理长期变化规律的应用。",
];

const helpGoals = [
  "更容易意识到自己的情绪变化",
  "发现情绪与日常生活之间的关系",
  "理解哪些行为、时间和环境容易影响自己的状态",
  "找到适合自己的恢复方式",
  "通过长期记录，更了解自己",
];

const targetUsers = [
  "20～40 岁左右，工作或学习压力较大的人",
  "感受到焦虑、疲惫或低落，但说不清原因的人",
  "有过写日记或 Mood Tracker 的想法，但难以坚持的人",
  "不喜欢过于专业、医疗化心理健康产品的人",
  "喜欢简单、好看、低负担产品体验的人",
];

const competitors = [
  {
    type: "Professional Mental Health Apps",
    strength: "数据维度丰富、分析方式较系统、能够长期观察身体与生活状态。",
    limitation:
      "功能、图表和指标较多，容易让疲惫用户感到正在进行严肃健康管理。",
    mimo: "Mimo 保留长期观察，但把复杂分析隐藏在简单体验之后。",
  },
  {
    type: "Lightweight Mood Trackers",
    strength: "输入方式简单，每天几秒，情绪变化容易被可视化。",
    limitation:
      "很多产品主要停留在记录今天开心或不开心，长期 Insight 较浅。",
    mimo: "Mimo 不只记录情绪，也记录行为与时间，用于长期 Pattern 观察。",
  },
  {
    type: "AI Journal / Chat Apps",
    strength: "AI 可以即时回应，适合自由表达复杂情绪。",
    limitation:
      "通常需要输入较长文字，AI 回应可能模板化，也可能过度解释用户状态。",
    mimo: "Mimo 把 AI 作为可选入口，AI 只提出观察与假设。",
  },
  {
    type: "Lightweight Visual Mood Apps",
    strength: "学习成本低，记录过程有趣，更容易让用户愿意打开。",
    limitation:
      "可爱和收集感可能成为主要价值，数据积累后未必产生深入洞察。",
    mimo: "Mimo 结合轻量视觉体验和长期 AI 洞察。",
  },
];

const painPoints = [
  "用户知道自己“最近有点累”，但不知道到底什么时候开始的。",
  "用户很难发现什么事情会让自己的状态变差。",
  "用户也很难意识到什么行为其实能够帮助自己恢复。",
  "现有产品可能输入负担过大、UI 过于严肃、长期记录后只有统计没有洞察。",
];

const problemAims = [
  "让用户用最低负担持续记录当前情绪、能量和当天发生的事。",
  "通过行为 × 时间 × 情绪的长期记录，帮助用户发现可能存在的关系。",
  "让 AI 输出观察、倾向和小建议，而不是诊断或因果判断。",
  "让产品像一个愿意每天打开几秒的小空间，而不是健康管理 Dashboard。",
];

const flow = ["Mood", "Energy", "Activities", "Optional Input", "Done"];

const records = [
  { title: "Mood", kind: "Required" },
  { title: "Energy", kind: "Required" },
  { title: "Activities", kind: "Required" },
  { title: "Time", kind: "Automatic" },
  { title: "Text", kind: "Optional" },
  { title: "Photo", kind: "Optional" },
  { title: "Voice", kind: "Optional" },
  { title: "AI Chat", kind: "Optional" },
];

const aiFeatures = [
  ["Daily Response", "完成记录后，AI 只提供非常轻量的反馈，不需要每次给建议。"],
  ["Pattern Detection", "根据长期记录寻找可能存在的模式，例如周四晚上的低能量更多。"],
  ["Recovery Pattern", "帮助用户发现散步、摄影、朋友聊天等可能与恢复状态同时出现。"],
  ["Stress Pattern", "帮助用户观察加班、通勤、睡眠不足或某些时间段的消耗倾向。"],
  ["Weekly Insight", "每周输出最重要的少量内容：趋势、变化、积极因素、压力因素、时间规律和小行动。"],
  ["Monthly Insight", "月度回顾像一本情绪月刊，而不是健康检查报告。"],
];

const principles = [
  ["One Screen, One Action", "每一屏只让用户完成一个主要动作。"],
  ["5–10 Seconds", "最低记录必须足够快，不产生写日记的心理压力。"],
  ["Progressive Disclosure", "先完成基本记录，想记录更多的人再展开文字、图片、语音、AI Chat。"],
  ["No Streak Anxiety", "不强调连续打卡天数、断签或红色警告。"],
  ["AI Has Boundaries", "AI 提供观察和可能性，不诊断、不判断性格、不声称因果。"],
  ["Simple Outside, Smart Inside", "用户看到的是简单记录和容易理解的洞察。"],
];

const screens = [
  "Today",
  "Mood Check-in",
  "Energy Check-in",
  "Activity Check-in",
  "Optional Input",
  "Complete",
  "Journey",
  "Insight",
  "AI Chat",
];

export default function PrdPage() {
  return (
    <main className="case-page">
      <nav className="case-nav">
        <a href="#top" className="case-brand">
          Mimo
        </a>
        <div>
          <a href="#what">What</a>
          <a href="#background">Background</a>
          <a href="#competitor">Competitor</a>
          <a href="#product">Product</a>
          <a href="#prototype">Prototype</a>
          <a href="/">Open Prototype ↗</a>
        </div>
      </nav>

      <section className="case-hero" id="top">
        <div>
          <p className="case-kicker">AI Mood Tracking App</p>
          <h1>Mimo</h1>
          <p className="case-statement">记录很轻，洞察很深。</p>
          <p className="case-lede">
            一个通过低负担情绪记录和 AI 长期分析，帮助用户发现情绪与生活习惯之间关系的 App。
          </p>
          <div className="case-meta">
            <span>Type: AI Mood Tracking App</span>
            <span>Role: Product / UX / Development</span>
            <span>Status: Graduation Project / Prototype</span>
            <span>Platform: Mobile App Prototype</span>
          </div>
          <a className="case-cta" href="/">
            Open Prototype →
          </a>
        </div>
        <div className="hero-placeholder" aria-label="Mimo visual preview placeholder">
          <img src="/moodImg/moodImg_1.png" alt="" />
          <p>Mimo visual preview</p>
          <span>Placeholder for final UI mockup / presentation image</span>
        </div>
      </section>

      <CaseSection
        id="what"
        label="What is Mimo"
        title="Mimo 是一个低负担情绪记录 + AI 长期洞察 App。"
      >
        <div className="what-grid">
          <article>
            <h3>Product Statement</h3>
            <p>记录很轻，洞察很深。</p>
          </article>
          <article>
            <h3>Core Value</h3>
            <p>每天最低只记录情绪、能量和今天发生了什么；长期由 AI 整理变化规律。</p>
          </article>
          <article>
            <h3>Not a Diagnosis Tool</h3>
            <p>Mimo 不以心理疾病诊断为目的，也不替用户判断“为什么”。</p>
          </article>
        </div>
      </CaseSection>

      <CaseSection id="background" label="Background" title="为什么需要一个更轻的情绪记录方式？">
        <div className="background-copy">
          {backgroundPoints.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>它不以心理疾病诊断为目的，而是帮助用户：</p>
          <ul>
            {helpGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
      </CaseSection>

      <CaseSection label="Target Users" title="For people who want to understand themselves without writing a complex diary.">
        <div className="target-list">
          {targetUsers.map((item) => (
            <article key={item}>{item}</article>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="competitor" label="Competitor Analysis" title="Mimo 的机会点在 Low effort × Deep insight。">
        <div className="comparison-table" role="table" aria-label="Competitor analysis">
          <div className="comparison-row header" role="row">
            <span>Category</span>
            <span>Strength</span>
            <span>Limitation</span>
            <span>Mimo Difference</span>
          </div>
          {competitors.map((item) => (
            <div className="comparison-row" role="row" key={item.type}>
              <strong>{item.type}</strong>
              <p>{item.strength}</p>
              <p>{item.limitation}</p>
              <p>{item.mimo}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection label="Pain Points" title="用户的困难不是“不会记录”，而是记录太重、回看太浅。">
        <div className="problem-grid">
          {painPoints.map((point) => (
            <article key={point}>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection label="Problem aims to solve" title="Mimo 想解决的核心问题。">
        <div className="aim-grid">
          {problemAims.map((aim, index) => (
            <article key={aim}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{aim}</p>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="product" label="Product Positioning" title="记录很轻，洞察很深。">
        <div className="positioning-grid">
          <article>
            <span>LIGHT INPUT</span>
            <h3>每天只需要 5–10 秒</h3>
            <ol>
              <li>Mood</li>
              <li>Energy</li>
              <li>Activities</li>
            </ol>
          </article>
          <article>
            <span>DEEP INSIGHT</span>
            <h3>长期帮助用户发现</h3>
            <ul>
              <li>什么让我疲惫</li>
              <li>什么让我恢复</li>
              <li>哪些时间容易低落</li>
              <li>哪些行为与积极状态同时出现</li>
            </ul>
          </article>
        </div>
      </CaseSection>

      <CaseSection label="Core Experience" title="5–10 seconds a day. One screen, one action.">
        <div className="flow-row">
          {flow.map((item, index) => (
            <article key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
        <p className="note-line">
          Text / Photo / Voice / AI Chat are optional. 即使全部跳过，也算成功完成记录。
        </p>
      </CaseSection>

      <CaseSection label="What Mimo Records" title="Required 很少，Optional 永远可以跳过。">
        <div className="record-map">
          <div className="record-center">How I feel</div>
          {records.map((record) => (
            <article key={record.title}>
              <h3>{record.title}</h3>
              <p>{record.kind}</p>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection label="AI feature" title="AI 负责整理长期变化，但不做诊断或因果判断。">
        <div className="ai-feature-grid">
          {aiFeatures.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="ai-boundary-line">
          AI 提出观察与假设，用户自己判断。推荐措辞包括：“最近出现这样的倾向”“可以继续观察”。
        </div>
      </CaseSection>

      <CaseSection label="UX Principles" title="简单在前台，专业能力藏在后台。">
        <div className="principle-grid">
          {principles.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection label="Visual Direction" title="Soft Color Journal + 简单可爱的美短猫头。">
        <div className="visual-grid">
          <article className="palette-card">
            {moodColors.map((mood) => (
              <span key={mood.name} style={{ background: mood.color }}>
                {mood.name}
              </span>
            ))}
          </article>
          <article className="avatar-card">
            <img src="/moodImg/moodImg_1.png" alt="Mimo cat icon" />
            <p>极简线条、小尺寸可识别、根据状态改变表情。</p>
          </article>
          <article>
            <h3>Keywords</h3>
            <p>Simple / Soft / Calm / Playful / Friendly / Lightweight</p>
          </article>
          <article>
            <h3>Avoid</h3>
            <p>Medical UI / Heavy Dashboard / Dense Charts / Clinical Language</p>
          </article>
        </div>
      </CaseSection>

      <CaseSection label="Information Architecture" title="四个入口，覆盖记录、回看、洞察和表达。">
        <div className="ia-tree">
          <span>Mimo</span>
          <span>Today</span>
          <span>Journey</span>
          <span>Insight</span>
          <span>Mimo / AI</span>
        </div>
      </CaseSection>

      <CaseSection id="prototype" label="Key Screens" title="当前 Prototype 覆盖的核心体验。">
        <div className="screen-gallery">
          {screens.map((screen, index) => (
            <article key={screen}>
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <img src={`/moodImg/moodImg_${(index % 9) + 1}.png`} alt="" />
              </div>
              <h3>{screen}</h3>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection label="MVP Scope" title="Now / Later">
        <div className="scope-grid">
          <article>
            <h3>MVP</h3>
            <p>Daily Check-in, Mood, Energy, Activity, Journey, Weekly Insight, AI Chat, Mock AI Analysis</p>
          </article>
          <article>
            <h3>Future</h3>
            <p>HealthKit, Apple Watch, Fitbit, passive data, sleep, HRV, notifications, photo, voice, edit, privacy settings</p>
          </article>
        </div>
      </CaseSection>

      <CaseSection label="What I'm Testing" title="毕业制作阶段最需要验证的三件事。">
        <div className="testing-grid">
          <article>
            <span>01</span>
            <h3>Input Effort</h3>
            <p>用户是否愿意每天花几秒记录？</p>
          </article>
          <article>
            <span>02</span>
            <h3>Desire to Return</h3>
            <p>视觉与体验是否让用户愿意持续打开？</p>
          </article>
          <article>
            <span>03</span>
            <h3>Insight Value</h3>
            <p>AI 是否提供了用户过去没有意识到的发现？</p>
          </article>
        </div>
      </CaseSection>

      <footer className="case-footer">
        <h2>Mimo</h2>
        <p>记录很轻，洞察很深。</p>
        <a href="/">Open Prototype →</a>
      </footer>
    </main>
  );
}

function CaseSection({
  children,
  id,
  label,
  title,
}: {
  children: ReactNode;
  id?: string;
  label: string;
  title: string;
}) {
  return (
    <section className="case-section" id={id}>
      <div className="section-heading">
        <p>{label}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
