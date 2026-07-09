// One-time helper: pushes the current site content into the 4 Notion
// databases so you don't have to retype everything by hand.
//
// Usage (run on your own machine, where NOTION_TOKEN etc. from .env.local
// have real internet access to reach Notion):
//   node scripts/seed-notion.js
//
// Safe to re-run, but re-running will create duplicate rows since it
// always inserts new pages rather than updating existing ones. Delete the
// old rows in Notion first if you want to re-seed from scratch.

const fs = require("fs");
const path = require("path");

function loadEnvLocal() {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  content.split("\n").forEach((line) => {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].trim();
    }
  });
}
loadEnvLocal();

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const NOTION_VERSION = "2022-06-28";

if (!NOTION_TOKEN) {
  console.error("Missing NOTION_TOKEN. Check .env.local");
  process.exit(1);
}

function title(text) {
  return { title: [{ text: { content: text } }] };
}
function richText(text) {
  return { rich_text: [{ text: { content: text } }] };
}
function number(n) {
  return { number: n };
}
function multiSelect(names) {
  return { multi_select: names.map((name) => ({ name })) };
}

async function createPage(databaseId, properties, label) {
  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ parent: { database_id: databaseId }, properties }),
  });
  const data = await res.json();
  if (!res.ok) {
    console.error(`FAILED (${label}):`, JSON.stringify(data, null, 2));
  } else {
    console.log(`Created: ${label}`);
  }
}

const ABOUT = [
  {
    tag: "PREVIOUS ME",
    order: 1,
    content:
      "Back then, I already knew who I wanted to become, what my career would be, and what it would take to get there. I got into the University of Economics and Law as the top entrance scorer in the Faculty of Information Systems. Over four years, I earned five scholarships by staying dedicated, and graduated with a Good classification Bachelor's degree at a 3.5/4 GPA. All of it, to prove I was right about myself from the very start.",
  },
  {
    tag: "CURRENT ME",
    order: 2,
    content:
      "Right now, I am gaining experience through a mix of projects, some from university, some from the company I work at, and I am hungry for the chance to prove what I can actually do. Experience is what matters most for a BA: the more you have, the more value you bring. Since I do not have years behind me yet, I lean on technology to help close that gap for now, a temporary bridge while I build up the real thing.",
  },
  {
    tag: "FUTURE ME",
    order: 3,
    content:
      "In the short term, I want to earn the Senior title. Not for the title itself, but as proof to myself that I have what it takes, a personal challenge more than anything else. In the long run, someone with both business thinking and systems thinking, someone who can see the forest and every tree in it.",
  },
];

const HONOR = [
  {
    category: "EDUCATION",
    order: 1,
    title: "University of Economics and Law",
    description:
      "Bachelor of Information Systems, Business Analytics and AI. Sep 2022 to May 2026, GPA 3.5/4. Entrance Valedictorian, five academic scholarships.",
  },
  {
    category: "AWARD",
    order: 2,
    title: "APMC 2025",
    description:
      "Research paper selected for presentation and publication at the 26th Asia Pacific Management Conference.",
  },
  {
    category: "CERTIFICATIONS",
    order: 3,
    title: "IELTS 7.5, MOS Excel, more",
    description:
      "Business Analysis Fundamentals (Microsoft/Coursera), Global Citizen Course (Swinburne), Honor Student (University of Nevada, Reno).",
  },
  {
    category: "EXPERIENCE",
    order: 4,
    title: "Viet Nam Silicon Co., Ltd.",
    description: "Business Analyst, Sep 2025 to Mar 2026.",
  },
];

const SKILLS = [
  {
    group: "Methodology",
    order: 1,
    tags: [
      "Requirements elicitation",
      "Process & workflow modeling",
      "Use case & user story writing",
      "Agile frameworks",
      "SDLC understanding",
      "UML & activity diagrams",
    ],
  },
  {
    group: "Data & Tools",
    order: 2,
    tags: [
      "SQL / MySQL",
      "Advanced Excel",
      "Power BI",
      "Jira",
      "Confluence",
      "Figma",
      "ERP systems",
      "AI/ML awareness",
    ],
  },
  {
    group: "People & Thinking",
    order: 3,
    tags: [
      "Teamwork & collaboration",
      "Stakeholder management",
      "Problem solving & critical thinking",
      "User centric mindset",
      "Adaptability & flexibility",
      "Time management & prioritization",
      "Active listening",
    ],
  },
];

const PROJECTS = [
  {
    name: "Nexus HR",
    order: 1,
    idxLabel: "01 — ERP, Frappe",
    role: "Business Analyst",
    client: "Viet Nam Silicon",
    team: "15 person dev team",
    typeLabel: "Type",
    typeValue: "Internal ERP, HR module",
    problem:
      "The HR Leave Application module was misaligned across three dimensions at once: the underlying business process, the system configuration, and the end-user experience. The approval workflow was overly complex and did not reflect how the organization actually operated, creating friction for both HR administrators managing requests and employees submitting them.",
    whatIDid:
      "Conducted an As-Is / To-Be analysis to benchmark current workflows against the target state, followed by a Gap Analysis to isolate root causes. Modeled the target process through UML and BPMN diagrams, decomposed delivery scope via a Work Breakdown Structure (WBS), authored the Functional Requirements Specification (FRS), and translated requirements into User Stories for the development backlog. Supported User Acceptance Testing (UAT) to validate the solution against business needs.",
    result:
      "Delivered a Leave Application module fully aligned with the organization's actual operating model, featuring an intuitive interface and a semi-automated approval logic that reduced manual handling at each stage of the request lifecycle.",
  },
  {
    name: "VNS E Learning",
    order: 2,
    idxLabel: "02 — Agile, EdTech",
    role: "Business Analyst",
    client: "Viet Nam Silicon",
    team: "7 people, 4 sprints",
    typeLabel: "Type",
    typeValue: "Internal + commercial MVP",
    problem:
      "The company had an urgent need for a self-owned knowledge platform to support employee training, rather than depending on external tools. The initiative was a previously shelved project being revived, which introduced its own challenge: inheriting legacy code with no surviving documentation to build from.",
    whatIDid:
      "Reverse-engineered and re-documented the existing legacy system from the ground up. Mapped and analyzed stakeholder demand, then made the case for a full rebuild rather than a patch. Produced mockups, a Business Requirements Document (BRD), a Functional Requirements Specification (FRS), Non-Functional Requirements (NFRs), UML diagrams, and User Stories. Managed scope and constraints across the full project lifecycle, covering planning, execution, and monitoring and controlling.",
    result:
      "Delivered a ready-to-launch e-learning platform covering the full feature set expected of an online learning product, architected to run either as a standalone system or as an integrated module within Nexus ERP.",
  },
  {
    name: "MyUEL",
    order: 3,
    idxLabel: "03 — Research, APMC 2025",
    role: "Business Analyst, Team Lead & First Author",
    client: "UEL, academic research",
    team: "5 person student team, 4 months",
    typeLabel: "Sample",
    typeValue: "811 students & faculty surveyed",
    problem:
      "At the time, UEL had no single mobile application consolidating student services. Services and utilities were scattered across separate websites, a fragmentation that measurably hurt the student learning experience as confirmed by our own survey data, and the university's existing web platforms offered no personalization. That gap was the premise for an all-in-one application.",
    whatIDid:
      "As team lead and first author, directed a team through a four-month project cycle, applying core project management practices end to end. Collected survey data from over 811 students and faculty, analyzed the resulting dataset, and conducted in-depth research into the UEL ecosystem. Performed systems analysis, designed the underlying database, built out prototypes, and applied User Acceptance Testing (UAT) to validate the design.",
    result:
      "The research directly shaped the MyUEL application through its feature, interface, and user-experience recommendations, and was published at APMC 2025, laying the groundwork for the MyUEL app students use today.",
  },
];

async function main() {
  for (const row of ABOUT) {
    await createPage(
      process.env.NOTION_DB_ABOUT,
      {
        Tag: title(row.tag),
        Order: number(row.order),
        Content: richText(row.content),
      },
      `About / ${row.tag}`
    );
  }

  for (const row of HONOR) {
    await createPage(
      process.env.NOTION_DB_HONOR,
      {
        Category: title(row.category),
        Order: number(row.order),
        Title: richText(row.title),
        Description: richText(row.description),
      },
      `Honor / ${row.category}`
    );
  }

  for (const row of SKILLS) {
    await createPage(
      process.env.NOTION_DB_SKILLS,
      {
        Group: title(row.group),
        Order: number(row.order),
        Tags: multiSelect(row.tags),
      },
      `Skills / ${row.group}`
    );
  }

  for (const row of PROJECTS) {
    await createPage(
      process.env.NOTION_DB_PROJECTS,
      {
        Name: title(row.name),
        Order: number(row.order),
        "Idx Label": richText(row.idxLabel),
        Role: richText(row.role),
        Client: richText(row.client),
        Team: richText(row.team),
        "Type Label": richText(row.typeLabel),
        "Type Value": richText(row.typeValue),
        Problem: richText(row.problem),
        "What I Did": richText(row.whatIDid),
        Result: richText(row.result),
      },
      `Project / ${row.name}`
    );
  }

  console.log("\nDone. Check your Notion databases, then edit freely from there.");
}

main();
