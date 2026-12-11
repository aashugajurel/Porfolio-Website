
export const profile = {
  name: "Aasish Gajurel", 
  role: "BSc CSIT student, Asian School of Management & Technology,Tribhuvan University",
  location: "Kathmandu, Nepal",
  statement:
    "BSc.CSIT student building practical web applications & exploring backend engineering. ",
  intro:
    "Fifth-semester BSc CSIT student. I like backend logic and clean interfaces equally.",
  about:
    "Building web apps between classes at ASMT and documenting what breaks. Ready to bring curiosity and clean code to a software engineering internship.",
  status: "available", // "available" = green, "busy" = yellow (working elsewhere), "away" = red
  facebook: "https://facebook.com/aasish.gajurel.2006",
  web3formsKey: "9fc90ac1-5245-4c51-921e-6ed948f3a19d",
  learning: ["Python", "Docker", "System Design"],
  email: "aasishgajurel662@gmail.com", 
  github: "https://github.com/aashugajurel", 
  linkedin: "https://www.linkedin.com/in/aasishgajurel2006/", 
  resume: "/aasishgajurel_resume.pdf", 
  updated: "2026-11-20", 
};

export const projects = [
  {
    title: "Safe-Her",
    meta: "React · 2026",
    summary:
      "SafeHer is a women centric ride-sharing platform focused on safe and comfortable travel.", 
    problem:
      "Women face safety concerns, harassment risks, and discomfort when riding with unknown male drivers.",
    built:
      "Built SafeHer, a women-only ride-sharing platform for safe and comfortable travel.",
    result:
      "Improved women's travel safety, comfort, and confidence through women-only ride matching.",
    links: [
      // { label: "Live", href: "#" },
      {
        label: "Code",
        href: "https://github.com/aashugajurel/SafeHer-Project",
      },
    ],
  },
  {
    title: "Job Portal System",
    meta: "HTML, CSS, JS · 2025",
    summary: "A web-based platform connecting job seekers with employers.",
    problem: "Simplified the process of finding and posting job opportunities.",
    built:
      "Developed a responsive job portal with job listings, search, and application features.",
    result: "Streamlined job discovery and application management.",
    links: [{ label: "Code", href: "https://github.com/aashugajurel/Job-Portal-Website-" }],
  },
  // {
  //   title: "",
  //   meta: "",
  //   summary: "",
  //   problem: "",
  //   built:
  //     "",
  //   result: "",
  //   links: [{ label: "Code", href: "#" }],
  // },
];

export const notes = [
  {
    title: "Why my useEffect ran twice",
    meta: "React · Nov 2026",
    summary: "A bug that only existed in development.", 
    problem: "A fetch fired two times on every page load.",
    cause:
      "React 18 Strict Mode mounts components twice in development on purpose.",
    fix: "Make the effect safe to repeat and clean up with an AbortController.",
    links: [],
  },
  {
    title: "Off-by-one in my binary search",
    meta: "DSA · Oct 2026",
    summary: "An infinite loop and the one-character fix.",
    problem: "The loop never ended for some inputs.",
    cause: "mid was never moved past the checked index.",
    fix: "Use low = mid + 1 and high = mid - 1.",
    links: [],
  },
];

export const education = [
  {
    when: "2024 – present",
    what: "BSc CSIT, Tribhuvan University",
    where: "Asian School of Management and Technology (ASMT); Gongaabu, Kathmandu",
    
  },
  {
    when: "2022 – 2024",
    what: "+2 Science , National Examination Board",
    where: "National School of Sciences Secondary School (NIST); Lainchaur, Kathmandu",
  }, 
];

export const skills = [
  {
    group: "Comfortable with",
    items: ["HTML & CSS","C","C++","JavaScript", "React", "Git & GitHub"],
  },
  {
    group: "Used in projects",
    items: ["MongoDB", "MySQL", "Tailwind"],
  },
  {
    group: "Learning now",
    items: ["Python", "System Analysis & Design ", "PHP"],
  },
];
