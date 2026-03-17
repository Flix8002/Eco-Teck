import { useMemo, useState } from "react";

const checklistItems = [
  {
    title: "Profile polish",
    detail: "Update bio, highlights, and story covers to match a single niche.",
  },
  {
    title: "Content engine",
    detail: "Plan 3 content pillars and batch 10–15 posts per month.",
  },
  {
    title: "Engagement routine",
    detail: "Reply to DMs, leave thoughtful comments, and use polls daily.",
  },
  {
    title: "Collaboration",
    detail: "Partner with creators in your niche once a week.",
  },
  {
    title: "Distribution",
    detail: "Cross-post to Reels, Shorts, and TikTok with consistent captions.",
  },
];

const safetyNotes = [
  "Buying followers or using bots violates Instagram terms and can harm reach.",
  "Growth goals depend on consistent, authentic content and community building.",
  "This planner helps you build a real strategy instead of guarantees.",
];

const faqItems = [
  {
    question: "Can this app add 20,000 followers automatically?",
    answer:
      "No. It provides a structured growth plan and tracking to help you build real followers over time.",
  },
  {
    question: "How long does it take to reach 20k?",
    answer:
      "Every account is different. The tracker helps you set milestones and measure weekly progress.",
  },
  {
    question: "What if I want to run ads?",
    answer:
      "Use the campaign planner section to outline goals, budget, and targeting ideas.",
  },
];

const milestones = [
  { label: "1k", description: "Solid niche + consistent posting" },
  { label: "5k", description: "Repeatable content pillars" },
  { label: "10k", description: "Community + collaborations" },
  { label: "20k", description: "Scaled distribution + partnerships" },
];

const weeklyTemplate = [
  "3 Reels + 2 carousels",
  "30 thoughtful comments",
  "2 collaborations or duets",
  "1 live session",
  "Track reach + saves",
];

const metricsConfig = [
  { label: "Followers now", key: "followers" },
  { label: "Weekly reach", key: "reach" },
  { label: "Engagement rate (%)", key: "engagement" },
];

const campaignsConfig = [
  { label: "Next campaign", key: "campaign" },
  { label: "Budget", key: "budget" },
  { label: "Target audience", key: "audience" },
];

const defaultMetrics = {
  followers: "",
  reach: "",
  engagement: "",
  campaign: "",
  budget: "",
  audience: "",
};

const growthSteps = [
  "Clarify your niche in one sentence.",
  "Produce content that matches what your audience saves and shares.",
  "Engage intentionally with 20 accounts daily.",
  "Collaborate weekly to share audiences.",
  "Review analytics every Sunday and adjust topics.",
];

function MetricField({ label, name, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </label>
  );
}

function App() {
  const [profileLink, setProfileLink] = useState("");
  const [goal, setGoal] = useState("20000");
  const [weeks, setWeeks] = useState("16");
  const [metrics, setMetrics] = useState(defaultMetrics);
  const [notes, setNotes] = useState("");
  const [completedTasks, setCompletedTasks] = useState(() =>
    checklistItems.map(() => false)
  );

  const perWeekTarget = useMemo(() => {
    const numericGoal = Number(goal);
    const numericWeeks = Number(weeks);
    if (!numericGoal || !numericWeeks) return 0;
    return Math.ceil(numericGoal / numericWeeks);
  }, [goal, weeks]);

  const handleMetricChange = (event) => {
    const { name, value } = event.target;
    setMetrics((current) => ({ ...current, [name]: value }));
  };

  const toggleTask = (index) => {
    setCompletedTasks((current) =>
      current.map((value, taskIndex) =>
        taskIndex === index ? !value : value
      )
    );
  };

  const completedCount = completedTasks.filter(Boolean).length;

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Instagram Growth Planner</p>
          <h1>Plan your path to 20,000 real followers</h1>
          <p>
            This app cannot add followers automatically. It helps you build a
            safe, sustainable growth plan tied to your profile link.
          </p>
        </div>
        <div className="card">
          <h2>Link your profile</h2>
          <p>Paste your Instagram profile link to personalize your plan.</p>
          <label className="field">
            <span>Profile URL</span>
            <input
              type="url"
              value={profileLink}
              onChange={(event) => setProfileLink(event.target.value)}
              placeholder="https://instagram.com/yourname"
            />
          </label>
          <div className="inline-fields">
            <label className="field">
              <span>Follower goal</span>
              <input
                type="number"
                min="1"
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Weeks to goal</span>
              <input
                type="number"
                min="1"
                value={weeks}
                onChange={(event) => setWeeks(event.target.value)}
              />
            </label>
          </div>
          <div className="summary">
            <p>Weekly follower target</p>
            <strong>{perWeekTarget.toLocaleString()}</strong>
          </div>
        </div>
      </header>

      <section className="grid two">
        <div className="card">
          <h2>Strategy checklist</h2>
          <p>
            Track the key actions that compound over time. Aim to finish all
            items weekly.
          </p>
          <div className="checklist">
            {checklistItems.map((item, index) => (
              <label key={item.title} className="check-item">
                <input
                  type="checkbox"
                  checked={completedTasks[index]}
                  onChange={() => toggleTask(index)}
                />
                <div>
                  <span>{item.title}</span>
                  <small>{item.detail}</small>
                </div>
              </label>
            ))}
          </div>
          <div className="progress">
            <span>Completed</span>
            <strong>
              {completedCount}/{checklistItems.length}
            </strong>
          </div>
        </div>

        <div className="card">
          <h2>Weekly growth scorecard</h2>
          <p>Log your metrics each week to spot what is working.</p>
          <div className="stack">
            {metricsConfig.map((item) => (
              <MetricField
                key={item.key}
                label={item.label}
                name={item.key}
                value={metrics[item.key]}
                onChange={handleMetricChange}
                placeholder={item.label}
              />
            ))}
          </div>
          <div className="divider" />
          <h3>Campaign planner</h3>
          <div className="stack">
            {campaignsConfig.map((item) => (
              <MetricField
                key={item.key}
                label={item.label}
                name={item.key}
                value={metrics[item.key]}
                onChange={handleMetricChange}
                placeholder={item.label}
              />
            ))}
          </div>
          <label className="field">
            <span>Notes</span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Wins, lessons, and next experiments."
            />
          </label>
        </div>
      </section>

      <section className="grid three">
        {milestones.map((milestone) => (
          <div key={milestone.label} className="card milestone">
            <span className="tag">{milestone.label} followers</span>
            <p>{milestone.description}</p>
          </div>
        ))}
      </section>

      <section className="grid two">
        <div className="card">
          <h2>Weekly action template</h2>
          <ul className="bullet">
            {weeklyTemplate.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>Growth steps</h2>
          <ol className="numbered">
            {growthSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid two">
        <div className="card">
          <h2>Safety reminders</h2>
          <ul className="bullet">
            {safetyNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>FAQ</h2>
          <div className="faq">
            {faqItems.map((item) => (
              <div key={item.question}>
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>
          Built to support real, sustainable Instagram growth with actionable
          habits.
        </p>
      </footer>
    </div>
  );
}

export default App;
