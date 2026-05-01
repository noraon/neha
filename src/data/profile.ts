export const profile = {
  name: "Neha Oraon",
  headline: "Software Engineer at Qualcomm | Ex-Samsung",
  location: "Bengaluru, Karnataka, India",
  summary:
    "Software engineer with 6+ years of professional experience building high-performance systems at industry-leading semiconductor companies. Skilled in low-level systems programming, performance optimization, and embedded software development. Passionate about writing clean, efficient code and solving complex engineering challenges.",
  linkedin: "https://www.linkedin.com/in/neha-oraon-690447166/",
  email: "neha.oraon@example.com",
} as const;

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
}

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Qualcomm",
    type: "Full-time",
    period: "Sep 2021 — Present",
    location: "Bengaluru, Karnataka, India",
    description:
      "Working on chipset-level software for Qualcomm's Snapdragon platform, focusing on performance-critical system components and firmware development.",
    responsibilities: [
      "Design and develop low-level firmware and system software for Snapdragon SoC platforms using C/C++",
      "Optimize critical code paths for power efficiency and real-time performance on embedded processors",
      "Collaborate with cross-functional hardware and software teams to debug and resolve complex system-level issues",
      "Develop and maintain automated test frameworks to validate firmware across multiple chipset generations",
      "Contribute to code reviews, architecture discussions, and documentation for internal engineering processes",
    ],
  },
  {
    role: "Software Engineer",
    company: "Samsung Electronics",
    type: "Full-time",
    period: "Jun 2019 — Aug 2021",
    location: "Noida, Uttar Pradesh, India",
    description:
      "Contributed to Samsung's mobile and consumer electronics software stack, building and optimizing system-level components for flagship devices.",
    responsibilities: [
      "Developed and maintained system-level software modules in C/C++ for Samsung's Tizen and Android platforms",
      "Implemented performance optimizations that reduced boot time and improved memory utilization on mobile devices",
      "Debugged kernel-level issues and resolved critical production defects with root cause analysis",
      "Worked closely with QA teams to establish comprehensive testing pipelines for software releases",
      "Participated in Agile sprints, delivering features on schedule for major product launch cycles",
    ],
  },
  {
    role: "Software Engineer",
    company: "Samsung Electronics",
    type: "Internship",
    period: "Jan 2019 — Apr 2019",
    location: "Noida, Uttar Pradesh, India",
    description:
      "Completed a focused internship on embedded systems development, gaining hands-on experience with Samsung's engineering workflows.",
    responsibilities: [
      "Built and tested embedded software prototypes for internal R&D projects using C and Linux toolchains",
      "Assisted senior engineers with debugging and profiling system performance bottlenecks",
      "Documented technical findings and presented project outcomes to the engineering team",
    ],
  },
];

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export const education: Education[] = [
  {
    school: "Indian Institute of Information Technology, Allahabad",
    degree:
      "Bachelor of Technology — Electronics and Communications Engineering",
    period: "2015 — 2019",
  },
  {
    school: "DAV Public School, Gandhi Nagar CCL, Ranchi",
    degree: "Intermediate",
    period: "",
  },
];

export const skills: string[] = [
  "C++",
  "C",
  "Data Structures",
  "Algorithms",
  "Linux",
  "Git",
  "Python",
  "Embedded Systems",
  "Problem Solving",
];
