export type Role = {
  title: string;
  dates: string;
  details: string[];
};

export type Job = {
  company: string;
  tagline: string;
  /** Omitted when the company's old domain now belongs to someone else. */
  url?: string;
  /** Newest first. */
  roles: Role[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "Gap Inc.",
    tagline: "For every generation there’s a Gap",
    url: "https://www.gap.com",
    roles: [
      {
        title: "Staff Software Engineer, Technical Lead",
        dates: "January 2022 to Present",
        details: [
          "Technical Lead of a team of ~20 Software Engineers working in squads on parallel efforts.",
          "I work with Engineering, Architecture, Infosec, Product and Design teams and help map the scope of projects and break down tasks to simplify large epics.",
          "I interview and mentor developers and help lay out the foundation for large features. I also perform code reviews as well as handle and teach release management.",
          "I help lead the development for Gap’s new authentication-related features and work within the critical buy path.",
        ],
      },
      {
        title: "Staff Software Engineer",
        dates: "October 2021 to January 2022",
        details: [
          "Help lead large company initiatives with technical planning, sizing, architecture, scalable design patterns, testing and implementation.",
        ],
      },
      {
        title: "Senior Software Engineer",
        dates: "February 2019 to October 2021",
        details: [
          "Helping the effort in Gap’s transition to micro frontends built with React, Redux and Node as well as a new, more polished UI/UX. I work on the architecture of both React and Node as well as build features and perform code reviews. I also build Jenkins pipelines and work with Azure.",
          "Write unit, integration and end to end tests that run in a Jenkins CI/CD pipeline and coordinate with multiple teams as well as help drive the effort in managing tasks and completing sprints in an Agile environment.",
        ],
      },
    ],
    stack: ["React", "Redux", "Node", "TestCafe", "Playwright", "TypeScript", "Jenkins", "Azure"],
  },
  {
    company: "throtl - freelance",
    tagline: "The one-stop-shop for auto enthusiasts",
    url: "https://www.throtl.com",
    roles: [
      {
        title: "Senior Frontend Engineer",
        dates: "November 2018 to February 2019",
        details: [
          "Collaborated with some very talented designers to revamp from the ground up the UI / UX / JS architecture. The first project’s goal was to help give the brand a more polished presence to enable more user sign-ups.",
          "The company has since seen a 650% jump in customer growth.",
        ],
      },
    ],
    stack: ["Ruby on Rails", "Angular"],
  },
  {
    company: "Instacart",
    tagline: "Groceries delivered in as little as 1 hour",
    url: "https://www.instacart.com",
    roles: [
      {
        title: "Full-Stack Engineer, Frontend Focus",
        dates: "April 2017 to October 2018",
        details: [
          "Built and maintained various features including an autocomplete system for personalized search results, the low stock experience as well as the replacements flow.",
          "Rebuilt from the ground-up the existing autocomplete implementation which was using a third-party static JavaScript library to generate suggestions to one where the suggestions are specific to the user and their prior behavior.",
          "Helped build and manage the low stock experience, an important part of the shopping experience for the end-user.",
          "Led and wrote the API development for Instacart’s replacements flow which serves all platforms (iOS, Android, web) as well as built the frontend for web & mobile web for this feature. Created test documentation for the various developers and was responsible for making sure everyone had what they needed to ensure each milestone was met, the project was completed on time and worked as expected.",
          "Balanced sprints and backlog tasks and successfully planned for and implemented features to meet quarterly goals while leading the coordination of group efforts when multiple teams were involved.",
        ],
      },
    ],
    stack: ["React", "Redux", "Ruby on Rails", "Redis", "Elasticsearch"],
  },
  {
    company: "Savvy",
    tagline: "Enables learners to book 1-1 video sessions with teachers.",
    roles: [
      {
        title: "Senior Frontend Engineer",
        dates: "July 2016 to April 2017",
        details: [
          "Worked with a talented designer to rebuild Savvy’s frontend UI/UX for a presence more in line with the domain and built countless marketing pages targeted at new user signups.",
          "Led Savvy’s frontend efforts, refactored state management patterns in the app and built the analytics platform along with various other aspects of the WebRTC-based app.",
          "Led the effort to integrate webpack and frontend testing using mocha and chai.",
        ],
      },
    ],
    stack: ["React", "Redux", "Ruby on Rails", "Webpack", "OpenTok", "AWS"],
  },
  {
    company: "Oak Labs, Inc.",
    tagline: "Bringing tech to retail.",
    roles: [
      {
        title: "Full-Stack Engineer, Frontend Focus",
        dates: "October 2015 to July 2016",
        details: [
          "Built the iPad app (iOS web view) used by retail associates at Polo Ralph Lauren (NYC & Dallas). The iPad app was built with Node and Angular (v1) and was used by the retail associates to be aware of requests originating from the mirrors in the dressing rooms: requests made by customers trying on clothes in the fitting room.",
          "Built the mirror event log import using AWS Redshift, AWS Lambda, AWS Firehose and Node.js. This mirror t-log data was collected, stored and then used to serve a real-time analytics dashboard built with Angular and Highcharts.",
          "Built and maintained Oak’s website and wrote Oak’s Frontend tests for interview candidates.",
        ],
      },
    ],
    stack: ["React", "Redux", "Angular", "Node", "Express", "Electron", "Mongo", "Redis", "AWS"],
  },
  {
    company: "Stanza",
    tagline: "Do more with your time.",
    url: "https://www.stanza.co",
    roles: [
      {
        title: "Full-Stack Engineer, Frontend Focus",
        dates: "March 2015 to October 2015",
        details: [
          "Responsible for a significant portion of Stanza’s frontend, built primarily with Angular.",
          "Built Stanza’s analytics dashboard and data visualizations with Highcharts along with an automated calendar-based mailer to enable clients to send custom, recurring email templates with their upcoming events.",
          "Built internal tools for the business development team to help streamline the sales process as well as the referral program at the time of Stanza’s Button 2.0 launch. Helped contribute to the documentation of and overall frontend architecture of Stanza’s codebase.",
        ],
      },
    ],
    stack: ["Angular", "Node", "Express", "Mongo", "Redis"],
  },
];
