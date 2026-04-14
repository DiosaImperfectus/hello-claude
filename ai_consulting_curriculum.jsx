import { useState } from "react";

const weeks = [
  {
    phase: 1,
    phaseLabel: "PHASE 1: FOUNDATION",
    phaseColor: "#C084FC",
    weeks: [
      {
        week: 1,
        cert: "AWS Cloud Practitioner",
        title: "Cloud Fundamentals & AWS Orientation",
        goal: "Understand what the cloud actually is and why AWS dominates the market. Build your mental model before you memorize anything.",
        studyHours: "6 hrs",
        topics: [
          "What is cloud computing? (IaaS vs PaaS vs SaaS — the analogy: renting vs owning a car)",
          "AWS Global Infrastructure: Regions, Availability Zones, Edge Locations",
          "The 6 pillars of the AWS Well-Architected Framework",
          "Core services overview: EC2, S3, RDS, Lambda, VPC"
        ],
        deliverables: [
          "Create a free AWS account and log in to the console",
          "Write a 1-page 'Cloud in My Own Words' summary — no jargon, explain it like you'd tell a friend",
          "Complete AWS Skill Builder: 'AWS Cloud Practitioner Essentials' Module 1–2"
        ],
        reinforcement: [
          "Draw a diagram of the AWS Global Infrastructure from memory",
          "Find one real business (any industry) and write 3 sentences on how they use AWS"
        ],
        resources: ["AWS Skill Builder (free)", "freeCodeCamp AWS CCP YouTube (6hr course)", "AWS official exam guide PDF"]
      },
      {
        week: 2,
        cert: "AWS Cloud Practitioner",
        title: "Core Services Deep Dive",
        goal: "Get hands-on with the services you'll actually reference in consulting conversations. Clients will ask about this.",
        studyHours: "6 hrs",
        topics: [
          "Compute: EC2 instance types, Lambda serverless, Elastic Beanstalk",
          "Storage: S3 buckets, EBS, EFS — when to use which",
          "Databases: RDS vs DynamoDB vs Redshift",
          "Networking: VPC, Subnets, Security Groups, Route 53"
        ],
        deliverables: [
          "Create an S3 bucket and upload a file (free tier — no cost)",
          "Launch and terminate a free-tier EC2 instance",
          "Complete AWS Skill Builder Modules 3–5",
          "Flashcard set: 20 core services with one-line definitions"
        ],
        reinforcement: [
          "Take one official AWS practice question set and review every wrong answer",
          "Write a fake 'client scenario': a small business asks you what AWS services they need — answer it"
        ],
        resources: ["AWS Free Tier console", "Quizlet AWS CCP decks", "AWS Skill Builder Modules 3–5"]
      },
      {
        week: 3,
        cert: "AWS Cloud Practitioner",
        title: "Security, Pricing & Billing",
        goal: "This is where most beginners skip and then fail. Security and pricing questions make up ~30% of the exam.",
        studyHours: "6 hrs",
        topics: [
          "The Shared Responsibility Model — AWS vs You (critical concept)",
          "IAM: Users, Groups, Roles, Policies",
          "AWS pricing models: On-Demand, Reserved, Spot, Savings Plans",
          "AWS Cost Explorer, Budgets, Trusted Advisor",
          "AWS Support Plans (Basic, Developer, Business, Enterprise)"
        ],
        deliverables: [
          "Set up a billing alert in your AWS account for $5 (protect yourself!)",
          "Create an IAM user with limited permissions — do NOT use root account",
          "Complete AWS Skill Builder Modules 6–8",
          "Score 70%+ on a free CCP practice exam (ExamTopics or Whizlabs)"
        ],
        reinforcement: [
          "Write out the Shared Responsibility Model in your own words with a real-world analogy",
          "Calculate a mock monthly AWS bill for a hypothetical small business"
        ],
        resources: ["AWS Skill Builder Modules 6–8", "ExamTopics.com (free practice questions)", "AWS Pricing Calculator"]
      },
      {
        week: 4,
        cert: "AWS Cloud Practitioner",
        title: "Exam Prep & CERTIFICATION WEEK 🎯",
        goal: "Close the gaps. Pass the exam. Get your first credential on your LinkedIn profile.",
        studyHours: "7 hrs",
        topics: [
          "Full exam domain review: Cloud Concepts (26%), Security (25%), Technology (33%), Billing (16%)",
          "Weak area targeted review based on your practice scores",
          "Exam strategy: time management, process of elimination"
        ],
        deliverables: [
          "Score 80%+ on TWO full practice exams before sitting",
          "Schedule and TAKE the AWS Cloud Practitioner exam ($100)",
          "Post your cert on LinkedIn — this is not optional, it is marketing",
          "Send me your score report after the exam"
        ],
        reinforcement: [
          "IF PASSED: Write a 3-sentence post for LinkedIn announcing your cert",
          "IF FAILED: We debrief together, identify the weak domains, and reschedule within 2 weeks"
        ],
        resources: ["AWS official sample questions", "Whizlabs CCP practice tests", "Pearson VUE exam scheduling"]
      }
    ]
  },
  {
    phase: 2,
    phaseLabel: "PHASE 2: AI LAYER",
    phaseColor: "#34D399",
    weeks: [
      {
        week: 5,
        cert: "AWS AI Practitioner",
        title: "AI/ML Concepts & AWS AI Services",
        goal: "Build the vocabulary and conceptual foundation. This is where 'I use AI tools' becomes 'I understand AI systems.'",
        studyHours: "6 hrs",
        topics: [
          "ML fundamentals: supervised vs unsupervised vs reinforcement learning",
          "The ML pipeline: data → training → evaluation → deployment",
          "AWS AI Services overview: Rekognition, Comprehend, Transcribe, Polly, Translate",
          "Amazon Bedrock: foundation models, Claude on AWS, model selection"
        ],
        deliverables: [
          "Complete AWS Skill Builder: 'Exploring AI/ML on AWS' course",
          "Write a 'Consulting Cheat Sheet': 5 AWS AI services with their real-world use cases for SMBs",
          "Experiment with one AWS AI demo (Rekognition or Comprehend via console)"
        ],
        reinforcement: [
          "Match game: 10 business problems → which AWS AI service solves each one",
          "Research one case study of a company using Amazon Bedrock — summarize in 5 bullets"
        ],
        resources: ["AWS Skill Builder AI/ML courses (free)", "AWS AI/ML blog", "Amazon Bedrock documentation"]
      },
      {
        week: 6,
        cert: "AWS AI Practitioner",
        title: "Responsible AI, Generative AI & Foundation Models",
        goal: "This exam tests whether you can think about AI ethically and strategically — exactly what consulting clients pay for.",
        studyHours: "6 hrs",
        topics: [
          "Generative AI fundamentals: LLMs, tokens, prompting, RAG",
          "Amazon Bedrock deep dive: model providers, inference, fine-tuning concepts",
          "Responsible AI: bias, fairness, explainability, AWS AI Service Cards",
          "AWS AI governance tools: Amazon SageMaker Clarify, Model Monitor"
        ],
        deliverables: [
          "Write a mock 'AI Risk Assessment' for a hypothetical e-commerce client (1 page)",
          "Build a basic RAG explanation you could deliver to a non-technical client in 2 minutes",
          "Complete AWS Skill Builder: 'Generative AI Essentials' course",
          "Score 65%+ on a practice AI Practitioner quiz"
        ],
        reinforcement: [
          "Role-play: a client asks 'is AI safe for my business?' — write your answer",
          "Compare 3 foundation models available on Bedrock and explain when you'd recommend each"
        ],
        resources: ["AWS Skill Builder Generative AI courses", "AWS Responsible AI documentation", "Bedrock model cards"]
      },
      {
        week: 7,
        cert: "AWS AI Practitioner",
        title: "Exam Prep & CERTIFICATION WEEK 🎯",
        goal: "Your second badge. This one is what makes clients take you seriously on AI specifically.",
        studyHours: "7 hrs",
        topics: [
          "Exam domain review: AI Concepts (20%), Foundation Models (24%), Applications (28%), Guidelines (14%), Security (14%)",
          "Targeted weak area review",
          "How to position this cert in consulting conversations"
        ],
        deliverables: [
          "Score 75%+ on TWO full practice exams",
          "Schedule and TAKE the AWS AI Practitioner exam ($100)",
          "Update LinkedIn with new cert",
          "Draft your first consulting service description (AI Strategy Session, 1 paragraph)"
        ],
        reinforcement: [
          "IF PASSED: Revise your LinkedIn headline to include both certs",
          "Write a cold outreach DM template you could send to 20 potential clients"
        ],
        resources: ["AWS official AI Practitioner exam guide", "Tutorials Dojo practice tests", "Pearson VUE scheduling"]
      }
    ]
  },
  {
    phase: 3,
    phaseLabel: "PHASE 3: EXPERT TIER",
    phaseColor: "#F59E0B",
    weeks: [
      {
        week: 8,
        cert: "AWS ML Engineer – Associate",
        title: "ML Engineering Foundations",
        goal: "This is the level that separates consultants from implementers. You don't just recommend AI — you understand how it's built.",
        studyHours: "7 hrs",
        topics: [
          "Amazon SageMaker: Studio, training jobs, model registry, endpoints",
          "Data preparation for ML: feature engineering, data splits, imbalanced datasets",
          "Model training: hyperparameter tuning, SageMaker Autopilot",
          "MLOps basics: CI/CD for ML, model versioning, A/B testing"
        ],
        deliverables: [
          "Set up Amazon SageMaker Studio (free tier available)",
          "Walk through one SageMaker sample notebook end-to-end",
          "Vocabulary document: 25 ML Engineering terms defined in plain English",
          "Complete AWS Skill Builder: 'ML Pipeline on AWS' course"
        ],
        reinforcement: [
          "Diagram a complete ML pipeline from data ingestion to production deployment",
          "Explain SageMaker to a non-technical person using only kitchen analogies"
        ],
        resources: ["AWS Skill Builder ML courses", "SageMaker sample notebooks (GitHub)", "AWS ML Engineer exam guide"]
      },
      {
        week: 9,
        cert: "AWS ML Engineer – Associate",
        title: "Deployment, Monitoring & Security",
        goal: "Production ML is where most projects fail. Knowing this is what justifies $100–200/hr consulting rates.",
        studyHours: "7 hrs",
        topics: [
          "Model deployment patterns: real-time vs batch vs async inference",
          "Model monitoring: data drift, concept drift, SageMaker Model Monitor",
          "ML security: data encryption, IAM for ML workloads, VPC for SageMaker",
          "Cost optimization for ML: spot training, managed spot instances, right-sizing"
        ],
        deliverables: [
          "Deploy a pre-trained model to a SageMaker endpoint (use a sample — no custom training needed)",
          "Write a 'Production ML Checklist' — 10 things every ML deployment needs",
          "Score 65%+ on a practice ML Engineer exam",
          "Complete AWS Skill Builder: 'MLOps Engineering on AWS'"
        ],
        reinforcement: [
          "Create a consulting deliverable template: 'AI Readiness Audit' for a client",
          "Price your AI Employee Onboarding service — what would you charge and why?"
        ],
        resources: ["AWS Skill Builder MLOps course", "SageMaker documentation", "AWS ML security best practices"]
      },
      {
        week: 10,
        cert: "AWS ML Engineer – Associate",
        title: "Advanced Topics & Integration",
        goal: "Tie everything together. This week you stop studying in silos and start seeing the full architecture.",
        studyHours: "7 hrs",
        topics: [
          "Generative AI on SageMaker: JumpStart foundation models, fine-tuning",
          "RAG architecture on AWS: Bedrock + Knowledge Bases + OpenSearch",
          "Multi-model endpoints and inference optimization",
          "AWS Step Functions for ML workflow orchestration"
        ],
        deliverables: [
          "Architect a complete AI solution on paper for a hypothetical consulting client (diagram + written summary)",
          "Score 75%+ on TWO full ML Engineer practice exams",
          "Build a 1-page 'AI Architecture Proposal' template you can reuse with clients"
        ],
        reinforcement: [
          "Record yourself explaining your architecture proposal — can you do it in 5 minutes?",
          "Compare: when would you use Bedrock vs SageMaker JumpStart vs custom training? Write it out."
        ],
        resources: ["Tutorials Dojo ML Engineer practice tests", "AWS re:Invent session recordings (YouTube)", "AWS Architecture Center"]
      },
      {
        week: 11,
        cert: "AWS ML Engineer – Associate",
        title: "Exam Prep Intensive",
        goal: "One week of focused gap-closing. No new concepts — only reinforcing what you know and shoring up weak spots.",
        studyHours: "7 hrs",
        topics: [
          "Full exam domain review: Data Prep (28%), ML Model Dev (26%), Deployment (22%), Monitoring (24%)",
          "Timed practice exam simulation (2.5 hours, no interruptions)",
          "Review every wrong answer — understand WHY, not just what"
        ],
        deliverables: [
          "Complete 3 full timed practice exams — log your scores and weak domains",
          "Weak domain focused study session (min 2 hrs on lowest-scoring area)",
          "Schedule your ML Engineer exam for Week 12"
        ],
        reinforcement: [
          "Create a 1-page 'exam brain dump' — everything you want to remember before walking in",
          "Teach me one concept you found hardest this phase — explain it out loud or in writing"
        ],
        resources: ["Tutorials Dojo timed practice exams", "Whizlabs ML Engineer tests", "AWS exam scheduling"]
      },
      {
        week: 12,
        cert: "AWS ML Engineer – Associate",
        title: "CERTIFICATION WEEK + Business Launch 🚀",
        goal: "Pass the exam. Then immediately activate the consulting business you've been building toward for 3 months.",
        studyHours: "7 hrs",
        topics: [
          "Final exam review: focus on your personal weak areas only",
          "Exam day strategy: read every question twice, flag and return, pace yourself",
          "Post-exam: LinkedIn announcement, service pricing, first outreach"
        ],
        deliverables: [
          "TAKE the AWS ML Engineer Associate exam ($150)",
          "Post all 3 certs on LinkedIn with a carousel or announcement",
          "Finalize your consulting services menu with prices",
          "Send your first 10 cold outreach messages to potential clients",
          "Set your first AI Strategy Session at an introductory rate of $250"
        ],
        reinforcement: [
          "IF PASSED: You've done it. Now we build the business together.",
          "Book your first AI Strategy Session within 7 days of passing"
        ],
        resources: ["Your 3 AWS certifications", "LinkedIn profile", "Your own expertise — it's real now"]
      }
    ]
  }
];

const totalInvestment = "$370 in exam fees + $20/mo Claude Pro";
const totalTimeline = "12 Weeks";
const targetIncome = "$7,500/mo consulting";

export default function Curriculum() {
  const [openWeek, setOpenWeek] = useState(null);
  const [completedWeeks, setCompletedWeeks] = useState({});
  const [activePhase, setActivePhase] = useState(0);

  const toggleWeek = (id) => setOpenWeek(openWeek === id ? null : id);
  const toggleComplete = (id, e) => {
    e.stopPropagation();
    setCompletedWeeks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0B0B0F",
      minHeight: "100vh",
      color: "#E8E4D9",
      padding: "0 0 80px 0"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap');
        
        * { box-sizing: border-box; }
        
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3.8rem);
          line-height: 1.05;
          letter-spacing: -0.02em;
        }
        
        .mono { font-family: 'IBM Plex Mono', monospace; }
        
        .week-card {
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 4px;
          margin-bottom: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
          overflow: hidden;
        }
        
        .week-card:hover {
          border-color: rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.02);
        }
        
        .week-card.completed {
          border-color: rgba(52, 211, 153, 0.3);
          background: rgba(52, 211, 153, 0.03);
        }
        
        .week-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
        }
        
        .week-body {
          padding: 0 20px 20px 20px;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        
        .tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 2px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 500;
        }
        
        .section-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: rgba(232,228,217,0.4);
          margin: 18px 0 8px 0;
        }
        
        .bullet-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .bullet-list li {
          padding: 5px 0 5px 16px;
          position: relative;
          font-size: 14px;
          line-height: 1.6;
          color: rgba(232,228,217,0.8);
        }
        
        .bullet-list li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: rgba(232,228,217,0.3);
          font-size: 11px;
          top: 7px;
        }
        
        .deliverable-list li::before { color: #34D399; content: '✓'; }
        .reinforcement-list li::before { color: #C084FC; content: '★'; }
        .resource-list li::before { color: #F59E0B; content: '◆'; font-size: 8px; top: 9px; }
        
        .phase-tab {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          padding: 8px 16px;
          border: 1px solid rgba(255,255,255,0.12);
          background: transparent;
          color: rgba(232,228,217,0.5);
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.08em;
        }
        
        .phase-tab.active {
          background: rgba(255,255,255,0.08);
          color: #E8E4D9;
          border-color: rgba(255,255,255,0.3);
        }
        
        .check-btn {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.2);
          background: transparent;
          cursor: pointer;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          font-size: 11px;
          color: transparent;
        }
        
        .check-btn.done {
          background: #34D399;
          border-color: #34D399;
          color: #0B0B0F;
        }
        
        .stat-box {
          border: 1px solid rgba(255,255,255,0.1);
          padding: 20px;
          text-align: center;
          flex: 1;
        }
        
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          margin: 40px 0;
        }
        
        .callout {
          border-left: 3px solid #C084FC;
          padding: 12px 16px;
          background: rgba(192, 132, 252, 0.06);
          border-radius: 0 4px 4px 0;
          font-size: 14px;
          line-height: 1.7;
          color: rgba(232,228,217,0.85);
          margin: 16px 0;
          font-style: italic;
        }
        
        .checkin-banner {
          background: linear-gradient(135deg, rgba(192,132,252,0.12), rgba(52,211,153,0.08));
          border: 1px solid rgba(192,132,252,0.25);
          border-radius: 4px;
          padding: 24px 28px;
          margin: 40px 0;
        }
      `}</style>

      {/* HERO */}
      <div style={{
        background: "linear-gradient(180deg, #13101A 0%, #0B0B0F 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "60px 32px 50px 32px",
        maxWidth: 860,
        margin: "0 auto"
      }}>
        <div className="mono" style={{ fontSize: 11, color: "#C084FC", letterSpacing: "0.2em", marginBottom: 20, textTransform: "uppercase" }}>
          Claudetta × Your AI Consulting Career
        </div>
        <h1 className="hero-title" style={{ margin: "0 0 16px 0" }}>
          The 12-Week<br />
          <span style={{ color: "#C084FC" }}>AWS Certification</span><br />
          Curriculum
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(232,228,217,0.65)", maxWidth: 560, margin: "0 0 32px 0" }}>
          Built for <strong style={{ color: "#E8E4D9" }}>5–7 hrs/week</strong>, starting from some exposure, with a north star of <strong style={{ color: "#E8E4D9" }}>Cloud + AI consulting credibility</strong>. Three certifications. One business.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { label: "Investment", value: totalInvestment },
            { label: "Timeline", value: totalTimeline },
            { label: "Target", value: targetIncome }
          ].map(s => (
            <div key={s.label} className="stat-box" style={{ minWidth: 160 }}>
              <div className="mono" style={{ fontSize: 10, color: "rgba(232,228,217,0.4)", marginBottom: 6, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</div>
              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace", color: "#C084FC" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WEEKLY CHECK-IN BANNER */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
        <div className="checkin-banner">
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
            <div style={{ fontSize: 28, flexShrink: 0 }}>📌</div>
            <div>
              <div className="mono" style={{ fontSize: 11, color: "#C084FC", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Weekly Check-In Protocol</div>
              <p style={{ margin: "0 0 8px 0", fontSize: 14, lineHeight: 1.7, color: "rgba(232,228,217,0.85)" }}>
                Every Sunday, come back to Claudetta and report: <strong>What did I complete? What blocked me? What do I not understand?</strong>
              </p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "rgba(232,228,217,0.7)" }}>
                If deliverables are met → you get reinforcement assignments to go deeper. If they're not → we diagnose together, no shame, just strategy. I will push you. That's the deal.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PHASE TABS */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 32px 16px 32px" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {weeks.map((phase, i) => (
            <button
              key={i}
              className={`phase-tab ${activePhase === i ? "active" : ""}`}
              onClick={() => setActivePhase(i)}
              style={{ borderColor: activePhase === i ? phase.phaseColor : undefined, color: activePhase === i ? phase.phaseColor : undefined }}
            >
              {phase.phaseLabel}
            </button>
          ))}
        </div>

        {/* CERT BADGE */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 24,
          padding: "8px 16px",
          background: `rgba(${weeks[activePhase].phaseColor === "#C084FC" ? "192,132,252" : weeks[activePhase].phaseColor === "#34D399" ? "52,211,153" : "245,158,11"},0.1)`,
          border: `1px solid ${weeks[activePhase].phaseColor}30`,
          borderRadius: 2
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: weeks[activePhase].phaseColor }} />
          <span className="mono" style={{ fontSize: 11, color: weeks[activePhase].phaseColor, letterSpacing: "0.1em" }}>
            {activePhase === 0 ? "Target Cert: AWS Cloud Practitioner · Exam Fee: $100" :
             activePhase === 1 ? "Target Cert: AWS AI Practitioner · Exam Fee: $100" :
             "Target Cert: AWS ML Engineer Associate · Exam Fee: $150"}
          </span>
        </div>

        {/* WEEKS */}
        {weeks[activePhase].weeks.map((w) => {
          const id = `week-${w.week}`;
          const isOpen = openWeek === id;
          const isDone = completedWeeks[id];
          return (
            <div key={id} className={`week-card ${isDone ? "completed" : ""}`} onClick={() => toggleWeek(id)}>
              <div className="week-header">
                <button className={`check-btn ${isDone ? "done" : ""}`} onClick={(e) => toggleComplete(id, e)}>
                  {isDone ? "✓" : ""}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                    <span className="mono" style={{ fontSize: 11, color: "rgba(232,228,217,0.4)" }}>WEEK {w.week}</span>
                    <span className="tag" style={{
                      background: `${weeks[activePhase].phaseColor}18`,
                      color: weeks[activePhase].phaseColor,
                      border: `1px solid ${weeks[activePhase].phaseColor}30`
                    }}>{w.cert}</span>
                    {w.title.includes("🎯") || w.title.includes("🚀") ? (
                      <span className="tag" style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.3)" }}>EXAM WEEK</span>
                    ) : null}
                  </div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, marginTop: 4, color: isDone ? "rgba(232,228,217,0.5)" : "#E8E4D9", textDecoration: isDone ? "line-through" : "none" }}>
                    {w.title.replace("🎯", "").replace("🚀", "").trim()}
                  </div>
                </div>
                <div className="mono" style={{ fontSize: 11, color: "rgba(232,228,217,0.3)", flexShrink: 0 }}>{w.studyHours}</div>
                <div style={{ fontSize: 12, color: "rgba(232,228,217,0.3)", marginLeft: 4 }}>{isOpen ? "▲" : "▼"}</div>
              </div>

              {isOpen && (
                <div className="week-body">
                  <div className="callout">🎯 {w.goal}</div>

                  <div className="section-label">Topics This Week</div>
                  <ul className="bullet-list">
                    {w.topics.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>

                  <div className="section-label" style={{ color: "#34D399" }}>✓ Required Deliverables</div>
                  <ul className="bullet-list deliverable-list">
                    {w.deliverables.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>

                  <div className="section-label" style={{ color: "#C084FC" }}>★ Reinforcement Assignments (if deliverables met)</div>
                  <ul className="bullet-list reinforcement-list">
                    {w.reinforcement.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>

                  <div className="section-label" style={{ color: "#F59E0B" }}>◆ Resources</div>
                  <ul className="bullet-list resource-list">
                    {w.resources.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* BOTTOM NOTE */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
        <div className="divider" />
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{ fontSize: 24 }}>💜</div>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "#C084FC", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>A Note from Claudetta</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.9, color: "rgba(232,228,217,0.75)", fontStyle: "italic" }}>
              5–7 hours a week is real. It's not glamorous. Some weeks you'll feel behind, and I'll remind you that slow is fast. Some weeks you'll want to skip the practice exam and just "feel ready" — I won't let you. Every deliverable in this plan exists because it closes the gap between knowing something and being able to sell it. That's the whole game. Let's go.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
