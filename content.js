/*
 * ============================================================
 *  RESUME CONTENT — AngularJS version
 *  Edit this file, then run:  node build.js
 *  That regenerates index.html and resume.html.
 *  Empty strings / empty lists are simply hidden.
 * ============================================================
 */
const cypress = { n: "Cypress", c: "#17202c", ink: "#fff", cd: "#69d3a7", inkd: "#111" };
const playwright = { n: "Playwright", c: "#2ead33", ink: "#fff" };

module.exports = {
  name: "Sneha Khivesara",
  title: "Senior AngularJS Developer",
  // Words that take turns in the title on the website (first one must appear in title)
  titleSwap: ["AngularJS", "JavaScript", "UI"],
  subtitle: "Front-End Engineer",
  location: "Pune, India",

  // Live address of this site. Shown (and clickable) on the PDF resume.
  siteUrl: "https://snehakhivesara.github.io/",
  metaDescription:
    "Sneha Khivesara — Senior AngularJS Developer and Front-End Engineer in Pune with 8+ years building authoring tools, interactive learning components and test automation for KITABOO.",

  resume: {
    file: "Sneha_Khivesara_AngularJS_Resume.pdf",
    tag: "angularjs.pdf · 1 page",
  },

  intro: [
    "I am a front-end developer with ==8+ years== of experience building enterprise web applications, interactive interfaces and reusable components with AngularJS, JavaScript, jQuery, HTML5 and SCSS. Most of that work has been on digital authoring and learning products.",
    "Today I am a Senior Product Engineer at BookIT Digital Technologies in Pune, building Carnegie Learning content on the KITABOO Authoring platform. On my own, I designed and built an end-to-end test automation platform for KITABOO Authoring that covers ==60+ components==, and I use AI-assisted tools in my daily work.",
  ],

  skills: [
    {
      group: "Frontend",
      items: [
        { n: "AngularJS", c: "#e23237", ink: "#fff" },
        { n: "JavaScript (ES6)", c: "#f7df1e", ink: "#111" },
        { n: "jQuery", c: "#0769ad", ink: "#fff" },
        { n: "HTML5", c: "#e34f26", ink: "#fff" },
        { n: "CSS3", c: "#1572b6", ink: "#fff" },
        { n: "SCSS", c: "#cc6699", ink: "#fff" },
        { n: "Bootstrap", c: "#7952b3", ink: "#fff" },
        { n: "Responsive design" },
      ],
    },
    {
      group: "Testing",
      items: [
        cypress,
        playwright,
        { n: "Jasmine", c: "#8a4182", ink: "#fff" },
        { n: "Karma", c: "#56c5a8", ink: "#111" },
        { n: "Unit testing" },
        { n: "Regression testing" },
        { n: "E2E testing" },
      ],
    },
    {
      group: "Tools",
      items: [
        { n: "Git", c: "#f05032", ink: "#fff" },
        { n: "GitHub", c: "#181717", ink: "#fff", cd: "#f0f6fc", inkd: "#111" },
        { n: "Jenkins", c: "#d24939", ink: "#fff" },
        { n: "Jira", c: "#0052cc", ink: "#fff" },
        { n: "VS Code", c: "#007acc", ink: "#fff" },
        { n: "Cursor AI", c: "#5b5bd6", ink: "#fff" },
      ],
    },
  ],

  work: [
    {
      role: "Senior Product Engineer",
      org: "BookIT Digital Technologies Pvt. Ltd. (KITABOO) · Pune",
      dates: "Jun 2025 – Present",
      about:
        "Carnegie Learning content on KITABOO Authoring: English Language Arts (Lenses on Literature) and World Language.",
      stack: [cypress, playwright, { n: "Cursor AI", c: "#5b5bd6", ink: "#fff" }],
      points: [
        "Develop and enhance authoring components: EPUB pages, Activity Steps, MCQ, Fill in the Blanks, Extended Response, Graphic Organizers and Multipart activities.",
        "Work across the Authoring, Preview and Reader workflows for ELA and World Language content.",
        "Fix front-end issues in component behaviour, content rendering and accessibility on the live platform.",
        "Contribute to EPUB optimization and glossary improvements.",
        "Build and maintain Cypress and Playwright automation for authoring workflows and regression testing.",
        "Prepare component support matrices and code-impact documentation for development and QC teams.",
      ],
      highlights: [
        "Carnegie Learning ELA and World Language authoring",
        "sole builder of the authoring test platform",
        "60+ components, ~90 Cypress specs",
        "EPUB analysis tool for QC",
      ],
    },
    {
      role: "Senior Product Engineer",
      org: "BookIT Digital Technologies Pvt. Ltd. (KITABOO) · Mumbai",
      dates: "Feb 2024 – May 2025",
      about: "",
      stack: [],
      points: [
        "Built reusable front-end components and turned UI/UX designs into working interfaces.",
        "Delivered application enhancements, UI improvements and bug fixes while keeping the code maintainable.",
        "Worked with cross-functional teams to deliver product requirements and resolve defects.",
      ],
      highlights: [],
    },
    {
      role: "Software Engineer",
      org: "Hurix Systems Pvt. Ltd. · Mumbai",
      dates: "Apr 2018 – Jan 2024",
      about: "Digital authoring and content platforms, including the KITABOO authoring tool, Kytes and Astra.",
      stack: [
        { n: "AngularJS", c: "#e23237", ink: "#fff" },
        { n: "JavaScript", c: "#f7df1e", ink: "#111" },
        { n: "jQuery", c: "#0769ad", ink: "#fff" },
        { n: "Bootstrap", c: "#7952b3", ink: "#fff" },
      ],
      points: [
        "Built responsive interfaces and reusable UI components with AngularJS, JavaScript, HTML5, CSS3, jQuery and Bootstrap, including custom jQuery plugins.",
        "Built interactive authoring features: drag-and-drop templates, table-of-contents management, assessments and widgets.",
        "Improved front-end performance with lazy loading, image optimization and code optimization.",
        "Contributed to Kytes and Astra, content platforms for curation, collaboration, secure access and usage tracking.",
      ],
      highlights: ["6 years on authoring and content platforms"],
    },
  ],

  projects: [
    {
      name: "Authoring Test Automation Platform",
      meta: "KITABOO Authoring · sole designer and developer",
      stack: [
        cypress,
        { n: "TypeScript", c: "#3178c6", ink: "#fff" },
        { n: "Node.js", c: "#339933", ink: "#fff" },
        { n: "Express" },
        { n: "MySQL", c: "#4479a1", ink: "#fff" },
        { n: "Puppeteer", c: "#01a5a5", ink: "#fff" },
        { n: "Docker", c: "#2496ed", ink: "#fff" },
      ],
      points: [
        "Designed and built, on my own, an end-to-end test automation platform for the KITABOO Authoring Tool, with a four-tier architecture: module, component, platform and end-to-end tests.",
        "Automated ==60+ authoring components== across ==about 90 Cypress specs==, using reusable selectors, custom commands, test data and standard workflows.",
        "Built a browser dashboard for targeted runs with live progress, screenshots and downloadable HTML, JSON and PDF reports.",
        "Added Jira-driven test generation, QC test-case traceability, run history and parallel/sharded execution.",
      ],
    },
    {
      name: "EPUB Performance Analysis Platform",
      meta: "KITABOO · for QC and development teams",
      stack: [],
      points: [
        "Built a tool that analyses EPUB structure and content metrics (glossary entries, annotations, paragraphs, interactive components), helping QC and development teams find content-heavy files and reduce manual validation.",
      ],
    },
  ],

  education: [
    {
      degree: "B.E. Computer Science and Engineering",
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
