import type { Cover } from "../components/Illustrations";

export const projects: {
  date: string;
  duration?: string;
  period?: string;
  selected?: boolean;
  title: string;
  type: Parameters<typeof Cover>[0]["type"] | "Part-time contract";
  summary: string;
  stack: string;
  points: string[];
  links: [string, string][];
}[] = [
  {
    date: "2019", period: "2019 · One semester",
    title: "Perfume Discovery & Review Platform", type: "Academic team project",
    summary: "Our team built a full-stack app for exploring fragrances by brand and community tags, rating products and sharing reviews.",
    stack: "Node.js, Express, MongoDB, Handlebars",
    points: [
      "Helped model users, fragrances and reviews in MongoDB, linking each review to its author and the product.",
      "Worked on server-side logic connecting product pages, review submissions and user profiles so people could find and manage their reviews.",
    ],
    links: [["GitHub", "https://github.com/xuan-62/Perfume"]],
  },
  {
    date: "2020", duration: "2–3 weeks", title: "Starlink", type: "Visualization",
    summary: "Follow the paths of Starlink satellites around Earth.",
    stack: "React, JavaScript",
    points: ["Built a visualization that traces the paths of Starlink satellites."],
    links: [["GitHub", "https://github.com/xuan-62/Starlink"]],
  },
  {
    date: "2020", duration: "2–3 weeks", title: "Around — Geo-Social Application", type: "Full stack",
    selected: true,
    summary: "Explore a neighborhood through photos and videos shared nearby.",
    stack: "Go, React, Elasticsearch, GCP, Docker, CircleCI",
    points: [
      "Built a Go backend and React frontend with JWT authentication, media uploads and location-based discovery.",
      "Designed REST APIs and Elasticsearch geospatial queries to refresh nearby posts as the map view changed. Deployed the app on GCP using Docker and CircleCI.",
    ],
    links: [
      ["GitHub · Backend", "https://github.com/xuan-62/Around"],
      ["GitHub · Frontend", "https://github.com/xuan-62/SocialNetwork"],
    ],
  },
  {
    date: "2020", duration: "2–3 weeks", title: "TinNews", type: "Android",
    summary: "Swipe through news stories and read cached articles offline.",
    stack: "Java, Android, Room, Retrofit, RxJava",
    points: [
      "Built an Android news reader using MVVM, Jetpack Navigation, LiveData and ViewModel.",
      "Added swipe gestures for browsing stories and cached articles in Room for offline reading.",
      "Used Retrofit and RxJava to fetch and manage news from REST APIs.",
    ],
    links: [["GitHub", "https://github.com/xuan-62/TinNews"]],
  },
  {
    date: "2020", duration: "4 weeks", title: "Laundry Reservation Backend", type: "Backend",
    summary: "A shared laundry room where residents can check availability, book machines and get reminders.",
    stack: "Java, MySQL, AWS RDS, Quartz, Tomcat, GitHub Actions",
    points: [
      "Led Java backend development for a four-person team building a laundry reservation app. Defined how components handled authentication, machine availability, bookings, issue reports and notifications.",
      "Used Quartz Scheduler to update reservation states and send email reminders. Coordinated component interfaces and integration across the team.",
    ],
    links: [
      ["GitHub · Backend", "https://github.com/xuan-62/WasherDryerBackend"],
      ["LinkedIn", "https://www.linkedin.com/in/xluo14/"],
    ],
  },
  {
    date: "2024-08", period: "Jan – Aug 2024",
    title: "LT3AE — Game & Web Development", type: "Part-time contract",
    selected: true,
    summary: "Outside my full-time engineering role, I led a small team of interns building the studio website and prototyped gameplay systems in Unreal Engine.",
    stack: "Unreal Engine, C++, Blueprints, Perforce",
    points: [
      "Broke website requirements into tasks, reviewed the interns’ implementations and coordinated technical and content requirements.",
      "Prototyped equipment and inventory mechanics using C++ and Blueprints.",
      "Helped the studio team integrate assets, debug issues and coordinate changes through Perforce.",
    ],
    links: [],
  },
  {
    date: "2026-08", title: "Ren’Py Creator Workflow", type: "Tooling",
    period: "Jul – Aug 2026 · Completed",
    selected: true,
    summary: "I supported a Ren’Py team on weekends, automating asset checks, builds and Steam uploads so writers and artists could focus on the game.",
    stack: "GitHub Actions, Python, Ren’Py, Git Submodules, CI/CD, Steam",
    points: [
      "Separated code and media into repositories linked by Git submodules and automated setup and synchronization for contributors.",
      "Built Python tools that compare manifests and file hashes to flag missing, outdated or inconsistent assets before integration.",
      "Automated reproducible Ren’Py builds and deployment to Steam with GitHub Actions.",
      "Planned a component layout that keeps scripts and configuration in Git and stores large art and audio files with Git LFS.",
    ],
    links: [],
  },
];
