export type Role = {
  title: string;
  dates: string;
  details: string[];
  stack: string[];
};

export type Job = {
  company: string;
  tagline: string;
  /** Omitted when the company's old domain now belongs to someone else. */
  url?: string;
  /** Newest first. */
  roles: Role[];
};

export const jobs: Job[] = [
  {
    company: "Gap Inc.",
    tagline: "For every generation there’s a Gap",
    url: "https://www.gap.com",
    roles: [
      {
        title: "Senior Staff Software Engineer",
        dates: "April 2025 to Present",
        details: [
          "I’m the primary author of Gap’s in-house agentic harness, built from the ground up and designed to work across departments.",
          "The harness engineering is everything an agent needs to do real work: context, tools, permissions and checks. The loop engineering is how it gets there: plan, make the change, test it, and go again until it passes.",
          "I train engineers in the latest agentic engineering practices.",
          "I also oversee a large domain that covers authentication and the critical buy path.",
        ],
        stack: [
          "Harness Engineering",
          "Loop Engineering",
          "Claude",
          "Codex",
          "TypeScript",
          "JavaScript",
          "React",
          "Next.js",
          "Node",
          "NestJS",
          "Express",
          "GraphQL",
          "Go",
          "Python",
          "Docker",
          "AKS",
          "GCP",
          "GitHub Actions",
          "New Relic",
        ],
      },
      {
        title: "Staff Software Engineer, Technical Lead",
        dates: "June 2021 to March 2025",
        details: [
          "Technical Lead of a team of ~20 Software Engineers working in squads on parallel efforts, including Gap’s authentication features and the critical buy path. I worked with Engineering, Architecture, Infosec, Product and Design to scope projects and break large epics into smaller tasks.",
          "Spent six months on Gap’s Core team, helping architect a new foundation for future product teams to build on.",
          "After that, led the full rebuild of an 18-route, authentication-driven app with Next.js, React Server Components and Tailwind. Load time dropped by about 70% across routes, and layout shift by about 90%.",
          "Added logging across the REST and GraphQL layers in line with PCI 4.0, which also made problems quicker to spot. With guidance from a Principal Engineer, moved the domain’s Node server from Jenkins to GitHub Actions and from PCF to AKS, using NGINX for a canary rollout.",
          "Built proofs of concept with new technologies and demoed them to the engineering organization and executive leadership, trade-offs included. I also interviewed and mentored developers, reviewed code, and handled and taught release management.",
        ],
        stack: [
          "TypeScript",
          "JavaScript",
          "React",
          "Next.js",
          "Redux",
          "Tailwind",
          "Node",
          "Express",
          "GraphQL",
          "Webpack",
          "Playwright",
          "TestCafe",
          "Jenkins",
          "GitHub Actions",
          "AKS",
        ],
      },
      {
        title: "Senior Software Engineer",
        dates: "February 2019 to June 2021",
        details: [
          "Helped move Gap to micro frontends built with React, Redux and Node, along with a new, more polished UI/UX. I worked on the architecture of both React and Node, built features and reviewed code.",
          "Led the full rebuild of one of Gap’s largest apps, which made it possible to migrate the Loyalty and Rewards program.",
          "Built Jenkins pipelines, worked with Azure and wrote the unit, integration and end to end tests that ran in CI. I also coordinated with multiple teams and helped manage tasks and complete sprints.",
        ],
        stack: [
          "JavaScript",
          "React",
          "Redux",
          "Node",
          "Express",
          "GraphQL",
          "Webpack",
          "Jenkins",
          "PCF",
          "Azure",
        ],
      },
    ],
  },
  {
    company: "throtl - freelance",
    tagline: "The one-stop-shop for auto enthusiasts",
    url: "https://www.throtl.com",
    roles: [
      {
        title: "Senior Software Engineer",
        dates: "November 2018 to February 2019",
        details: [
          "Worked with a small team of designers, engineers and product people to revamp the UI / UX / JS architecture from the ground up. The first project’s goal was to help give the brand a more polished presence to enable more user sign-ups.",
          "It tested well, and customer growth went up 650%.",
        ],
        stack: ["Ruby on Rails", "Angular"],
      },
    ],
  },
  {
    company: "Instacart",
    tagline: "Groceries delivered in as little as 1 hour",
    url: "https://www.instacart.com",
    roles: [
      {
        title: "Full-Stack Software Engineer",
        dates: "April 2017 to October 2018",
        details: [
          "Software Engineer on the Search & Discovery team. Rebuilt search autocomplete from the ground up and integrated it with Instacart’s in-house machine learning, so suggestions were based on each person and what they’d done before. The old version ran on a static third-party library.",
          "Led the API for the replacements flow, which served iOS, Android and web, and built the frontend for web and mobile web.",
          "Helped build and manage the low stock experience. I also wrote the test documentation for replacements and coordinated the work when several teams were involved.",
        ],
        stack: ["React", "Redux", "Ruby on Rails", "Redis", "Elasticsearch"],
      },
    ],
  },
  {
    company: "Savvy",
    tagline: "Enables learners to book 1-1 video sessions with teachers.",
    roles: [
      {
        title: "Senior Software Engineer",
        dates: "July 2016 to April 2017",
        details: [
          "Led Savvy’s frontend. Worked with a designer and a product person to rebuild it, and built the marketing pages aimed at new sign-ups.",
          "Built the analytics platform and other parts of the WebRTC video app, and refactored how it managed state.",
          "Brought in webpack and set up frontend testing with mocha and chai.",
        ],
        stack: ["React", "Redux", "Ruby on Rails", "Webpack", "OpenTok", "AWS"],
      },
    ],
  },
  {
    company: "Oak Labs, Inc.",
    tagline: "Bringing tech to retail.",
    roles: [
      {
        title: "Full-Stack Software Engineer",
        dates: "October 2015 to July 2016",
        details: [
          "Built the iPad app that store associates used at Polo Ralph Lauren in NYC and Dallas. Customers made requests from smart mirrors in the fitting rooms, and associates saw and answered them on the iPad.",
          "Built the import for the mirrors’ event logs with Node, AWS Lambda, Firehose and Redshift, and the real-time analytics dashboard that ran on that data.",
          "Built and maintained Oak’s website, and wrote the frontend tests for interview candidates.",
        ],
        stack: ["React", "Redux", "Angular", "Node", "Express", "Electron", "Mongo", "Redis", "AWS"],
      },
    ],
  },
  {
    company: "Stanza",
    tagline: "Do more with your time.",
    url: "https://www.stanza.co",
    roles: [
      {
        title: "Full-Stack Software Engineer",
        dates: "March 2015 to October 2015",
        details: [
          "Built a large part of Stanza’s frontend, mostly in Angular, including the analytics dashboard and its data visualizations.",
          "Built the Timeline Mailer, which let clients send custom, recurring emails about their upcoming events.",
          "Led the build of the referral program for the Button 2.0 launch, and built internal tools for the business development team.",
        ],
        stack: ["Angular", "Node", "Express", "Mongo", "Redis"],
      },
    ],
  },
];
