/*
 * ============================================================
 *  RESUME CONTENT — AngularJS / JavaScript version
 *  Edit this file, then run:  node build.js
 *  That regenerates index.html and resume.html.
 *  Empty strings / empty lists are simply hidden.
 * ============================================================
 */
const c = (n, col, ink, cd, inkd) => ({ n, c: col, ink, cd, inkd });
const angular = c("Angular", "#dd0031", "#fff");
const angularjs = c("AngularJS", "#e23237", "#fff");
const ts = c("TypeScript", "#3178c6", "#fff");
const rxjs = c("RxJS", "#b7178c", "#fff");
const js = c("JavaScript", "#f7df1e", "#111");
const jquery = c("jQuery", "#0769ad", "#fff");
const bootstrap = c("Bootstrap", "#7952b3", "#fff");
const cypress = c("Cypress", "#17202c", "#fff", "#69d3a7", "#111");
const playwright = c("Playwright", "#2ead33", "#fff");
const puppeteer = c("Puppeteer", "#01a5a5", "#fff");
const node = c("Node.js", "#339933", "#fff");
const mysql = c("MySQL", "#4479a1", "#fff");
const docker = c("Docker", "#2496ed", "#fff");
const claude = c("Claude", "#d97757", "#fff");
const jiraApi = c("Jira REST API", "#0052cc", "#fff");

module.exports = {
  name: "Sneha Khivesara",
  title: "Senior AngularJS / JavaScript Developer",
  subtitle: "Front-End Engineer",
  location: "Pune, India",

  // Live address of this site. Shown (and clickable) on the PDF resume.
  siteUrl: "https://snehakhivesara.github.io/",
  metaDescription:
    "Sneha Khivesara — Senior AngularJS / JavaScript Developer in Pune with 8+ years building enterprise e-learning SPAs, reusable components, WCAG 2.1 accessibility and test automation for KITABOO.",

  // One line under the portfolio link on the PDF
  portfolioBlurb: "Interactive resume with projects, work highlights and PDF download",

  resume: {
    file: "Sneha_Khivesara_AngularJS_Resume.pdf",
    tag: "angularjs.pdf · 2 pages",
  },

  intro: [
    "I am a front-end developer with 8+ years of experience building enterprise e-learning single-page applications with AngularJS, JavaScript, jQuery, HTML5 and SCSS. My focus is reusable components, WCAG 2.1 accessibility, performance and test automation.",
    "Today I am a Senior Product Engineer at BookIT Digital Technologies (KITABOO) in Pune, where I lead the front-end team on the Carnegie Learning platform: code reviews, mentoring, client requirements and release quality. On my own, I built a QA automation platform that covers 60+ components and cut regression testing from 8 hours to 2. I use AI-assisted tools (Claude, GitHub Copilot, Cursor) every day.",
  ],

  skills: [
    {
      group: "Frontend",
      items: [angularjs, c("JavaScript (ES6+)", "#f7df1e", "#111"), jquery, c("HTML5", "#e34f26", "#fff"), c("CSS3", "#1572b6", "#fff"), c("SCSS", "#cc6699", "#fff"), bootstrap, angular, ts, rxjs],
    },
    {
      group: "UI engineering",
      items: [{ n: "Single-page applications" }, { n: "Reusable component libraries" }, { n: "Responsive design" }, { n: "Cross-browser compatibility" }, { n: "Lazy loading" }, { n: "Performance optimization" }],
    },
    {
      group: "Accessibility",
      items: [c("WCAG 2.1", "#005a9c", "#fff"), { n: "ARIA" }, { n: "Keyboard navigation" }, { n: "Focus management" }, { n: "Screen-reader testing (NVDA)" }],
    },
    {
      group: "Testing",
      items: [cypress, playwright, puppeteer, c("Jasmine", "#8a4182", "#fff"), c("Karma", "#56c5a8", "#111"), { n: "E2E automation" }, { n: "Regression testing" }],
    },
    {
      group: "Backend and DevOps",
      items: [node, c("Express.js", "#444", "#fff", "#ddd", "#111"), { n: "REST APIs" }, mysql, docker],
    },
    {
      group: "Tools and AI",
      items: [c("Git", "#f05032", "#fff"), c("GitHub", "#181717", "#fff", "#f0f6fc", "#111"), c("Jenkins", "#d24939", "#fff"), c("Jira", "#0052cc", "#fff"), jiraApi, c("VS Code", "#007acc", "#fff"), claude, c("GitHub Copilot", "#6e40c9", "#fff"), c("Cursor AI", "#5b5bd6", "#fff")],
    },
    {
      group: "Practices",
      items: [{ n: "Agile / Scrum" }, { n: "Code reviews" }, { n: "Team leadership" }, { n: "Mentoring" }, { n: "Requirement analysis" }, { n: "Client communication" }],
    },
  ],

  // Each company: role, dates, then its projects (shown as Project 1, Project 2, ...)
  work: [
    {
      org: "BookIT Digital Technologies Pvt. Ltd. (KITABOO)",
      location: "Pune",
      role: "Senior Product Engineer",
      dates: "Feb 2024 – Present",
      highlights: [
        "front-end team lead and mentor",
        "15 new + 21 enhanced Angular components",
        "regression testing: 8 hours to 2",
        "WCAG 2.1 accessibility fixes",
      ],
      projects: [
        {
          name: "Carnegie Learning – Enterprise Learning Platform",
          role: "Senior Front End Developer, Team Lead and Mentor",
          about: "English Language Arts (Lenses on Literature) and World Language programs on KITABOO Authoring.",
          stack: [angular, angularjs, ts, js, rxjs, c("HTML5", "#e34f26", "#fff"), c("SCSS", "#cc6699", "#fff"), cypress, playwright, claude, c("Git", "#f05032", "#fff"), c("Jira", "#0052cc", "#fff")],
          points: [
            "Lead the front-end team in Agile/Scrum, driving sprint priorities, code reviews and release quality, and mentor junior developers through code walkthroughs and debugging sessions.",
            "Work directly with the client to turn requirements into technical specs, with support matrices and code-impact analyses that assess release risk before deployment.",
            "Built 15 new and enhanced 21 existing reusable Angular components for the assessment module: MCQ, Fill in the Blanks, Extended Response, Graphic Organizers, Multipart and Activity Steps.",
            "Keep component behaviour and rendering consistent across Authoring, Preview and Reader, so content looks the same from creation to the student's screen.",
            "Resolved WCAG 2.1 issues: keyboard navigation, ARIA roles, focus management and screen-reader support.",
            "Refactored Angular code and EPUB rendering for faster loading of content-heavy chapters, and contribute to EPUB optimization and glossary improvements.",
            "Build Cypress and Playwright automation for authoring workflows and regression testing.",
          ],
          impact: "Delivered new and improved assessment components on a live learning platform while keeping releases stable, accessible and on time.",
        },
        {
          name: "QA Test Automation Platform",
          role: "Front-End Developer and Automation Platform Developer (built independently)",
          about: "",
          stack: [angular, ts, c("HTML5", "#e34f26", "#fff"), c("SCSS", "#cc6699", "#fff"), node, c("Express.js"), mysql, cypress, puppeteer, docker, jiraApi],
          points: [
            "Spotted a QA bottleneck and built, on my own, an Angular web platform that lets testers with no coding background run and monitor automated tests themselves.",
            "Built the dashboard from reusable Angular components (spec picker, run queue, live progress panel, results table, failure viewer) with real-time success/failure tracking and no page reloads.",
            "Created a failure-investigation view with screenshots, logs and run history to spot recurring bugs at a glance.",
            "Connected the dashboard to a lightweight Node.js service that runs parallel, sharded tests in Docker.",
            "Automated 60+ authoring components across ~90 Cypress (TypeScript) specs, using a reusable four-level framework where new scenarios plug in without new test logic.",
            "Integrated Jira to generate test cases from user stories, link each test case to its story with pass/fail status, and report results in HTML, PDF and video.",
          ],
          impact: "Cut regression testing from 8 hours to 2 (75%) by automating test execution, removed testers' dependence on developers, and gave every release full requirement traceability.",
        },
        {
          name: "EPUB Performance Analysis Platform",
          role: "Developer · internal tool",
          about: "",
          stack: [js, node, c("HTML5", "#e34f26", "#fff"), c("CSS3", "#1572b6", "#fff")],
          points: [
            "Built an internal tool that reports structured metrics per EPUB file (glossary entries, annotations, paragraphs, interactive elements).",
            "Pinpoints the files behind slow loading and rendering in the Reader, giving QA and development teams a data-driven way to fix them.",
          ],
          impact: "",
        },
      ],
    },
    {
      org: "Hurix Systems Pvt. Ltd.",
      location: "Mumbai",
      role: "Software Engineer – Front End",
      dates: "Apr 2018 – Jan 2024",
      highlights: ["Star of the Month, 3 times", "6 years on authoring and content platforms"],
      projects: [
        {
          name: "KITABOO Authoring 2.0 – Digital Content Authoring Platform",
          role: "Front End Developer",
          about: "",
          stack: [angularjs, angular, js, jquery, c("HTML5", "#e34f26", "#fff"), c("CSS3", "#1572b6", "#fff"), bootstrap],
          points: [
            "Built drag-and-drop template interfaces, table-of-contents management, assessment builders and interactive widgets that let publishers create digital books without writing code.",
            "Created custom jQuery plugins and reusable UI components shared across the authoring suite, cutting duplicate code and speeding up delivery of new features.",
            "Worked with product, design and QA teams in Agile sprints to take features from design to production release.",
          ],
          impact: "Made digital publishing faster for non-technical authors; recognised as Star of the Month three times.",
        },
        {
          name: "Kytes – Content Curation and Collaboration Platform",
          role: "Front End Developer",
          about: "",
          stack: [angularjs, angular, js, jquery, bootstrap],
          points: [
            "Built responsive Angular interfaces for content curation, sharing, remixing and collaboration.",
            "Turned UI/UX designs into pixel-accurate, reusable front-end components with cross-browser compatibility.",
            "Improved page performance through lazy loading, pagination, image optimization and code-level refactoring.",
          ],
          impact: "",
        },
        {
          name: "Astra – Content Security Platform",
          role: "Front End Developer",
          about: "",
          stack: [angularjs, angular, js, jquery, bootstrap],
          points: [
            "Built the front end for secure content creation, remixing and role-based access control (RBAC).",
            "Developed usage-monitoring dashboards that show clients how protected content is accessed and used.",
          ],
          impact: "Earned client appreciation for intuitive, accessible design.",
        },
      ],
    },
  ],

  // Shown before Education, newest first
  recognition: [
    {
      title: "Cyber Sentinel Award – Best Secure Web Code",
      by: "PromptWars Hackathon, Hack2Skill · Pune",
      year: "2026",
      note: "Built and delivered a complete web application solo with an AI-first workflow, reviewing all AI-generated code for security.",
    },
    { title: "Claude 101", by: "Anthropic Academy · certificate of completion", year: "2026" },
    { title: "AI for All – Prompt Engineering Basics", by: "KITABOO · certificate of completion", year: "2026" },
    { title: "Star of the Month, 3 times", by: "Hurix Systems · for contributions to KITABOO Authoring 2.0", year: "2020 – 2021" },
    { title: "Client appreciation", by: "For intuitive, responsive design and improved web accessibility", year: "" },
  ],

  education: [
    {
      degree: "Bachelor of Engineering – Computer Science and Engineering",
      school: "T.K.I.E.T., Shivaji University · Warananagar",
      years: "2017",
    },
  ],

  contact: {
    email: "sneha.khivesara20@gmail.com",
    phone: "+91 97631 22730", // set to "" to hide your number on the public website
    linkedin: "https://www.linkedin.com/in/sneha-khivesara/",
    github: "https://github.com/snehakhivesara",
  },
};
