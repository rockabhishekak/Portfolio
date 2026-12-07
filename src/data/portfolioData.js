export const personalInfo = {
  "name": "Abhishek Kumar",
  "role": "Full Stack Developer · B.Tech CSE",
  "tagline": "Building high-performance web applications, scalable APIs, and energy-efficient systems.",
  "bio": "I study Computer Science and Engineering at Lovely Professional University. My projects include a crop advisory platform built with Node.js and MongoDB, and a CPU scheduling simulator that compares energy use against FCFS.",
  "status": "Available for SDE / Full-Stack Roles",
  "location": "India",
  "stats": [
    {
      "label": "LeetCode Solved",
      "value": "100+",
      "detail": "Algorithms & Data Structures"
    },
    {
      "label": "Academic CGPA",
      "value": "8.69",
      "detail": "B.Tech Computer Science & Eng."
    },
    {
      "label": "Energy Optimization",
      "value": "19.86%",
      "detail": "CPU Scheduler DVFS Benchmark"
    },
    {
      "label": "Certificates",
      "value": "4",
      "detail": "Infosys, Tech Veda, Coding Tantra"
    }
  ],
  "contacts": {
    "email": "abhishekji7631@gmail.com",
    "phone": "+91-8538966882",
    "linkedin": "https://www.linkedin.com/in/akabhishekak/",
    "github": "https://github.com/rockabhishekak/",
    "leetcode": "https://leetcode.com/u/rockabhishekak/"
  }
};

export const skillsData = {
  "languages": {
    "title": "Languages",
    "skills": [
      {
        "name": "Java",
        "icon": "Code2"
      },
      {
        "name": "TypeScript",
        "icon": "Code2"
      },
      {
        "name": "Python",
        "icon": "Code2"
      },
      {
        "name": "C",
        "icon": "Code2"
      },
      {
        "name": "C++",
        "icon": "Code2"
      },
      {
        "name": "JavaScript",
        "icon": "Code2"
      },
      {
        "name": "SQL",
        "icon": "Code2"
      }
    ]
  },
  "web": {
    "title": "Web Technologies",
    "skills": [
      {
        "name": "HTML5",
        "icon": "Layout"
      },
      {
        "name": "CSS3",
        "icon": "Layout"
      },
      {
        "name": "React.js",
        "icon": "Layout"
      },
      {
        "name": "Next.js",
        "icon": "Layout"
      },
      {
        "name": "Express.js",
        "icon": "Layout"
      }
    ]
  },
  "core": {
    "title": "Core CS & Databases",
    "skills": [
      {
        "name": "DBMS",
        "icon": "Database"
      },
      {
        "name": "Object-Oriented Programming",
        "icon": "Database"
      },
      {
        "name": "Data Structures & Algorithms",
        "icon": "Database"
      },
      {
        "name": "MongoDB",
        "icon": "Database"
      }
    ]
  },
  "tools": {
    "title": "Tools",
    "skills": [
      {
        "name": "Git",
        "icon": "GitBranch"
      },
      {
        "name": "GitHub",
        "icon": "GitBranch"
      },
      {
        "name": "VS Code",
        "icon": "GitBranch"
      },
      {
        "name": "Jira",
        "icon": "GitBranch"
      }
    ]
  },
  "soft": {
    "title": "Soft Skills",
    "skills": [
      {
        "name": "Problem-Solving",
        "icon": "Workflow"
      },
      {
        "name": "Critical Thinking",
        "icon": "Workflow"
      },
      {
        "name": "Teamwork",
        "icon": "Workflow"
      },
      {
        "name": "Adaptability",
        "icon": "Workflow"
      },
      {
        "name": "Communication",
        "icon": "Workflow"
      }
    ]
  }
};

export const projectsData = [
  {
    "id": "mitti-ki-baat",
    "title": "Mitti Ki Baat",
    "category": "Full Stack Platform",
    "period": "Aug 2026",
    "featured": true,
    "tagline": "A full-stack smart agriculture platform for soil health, crop information, and sustainable farming.",
    "problem": "Farmers need crop information and guidance on pests and diseases in one place.",
    "solution": "Built interactive crop and FAQ pages with form validation and asynchronous Fetch requests. The Express REST API integrates Perenual for pest and disease information. MongoDB stores users and inquiries.",
    "metrics": [
      {
        "label": "Pest and disease information",
        "value": "Perenual API",
        "detail": "Integrated with the crop advisory workflow."
      }
    ],
    "techStack": [
      "HTML5/CSS3",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Perenual API"
    ],
    "github": "https://github.com/rockabhishekak/MITTI_KI_BAAT",
    "gradient": "from-emerald-500/20 via-green-500/10 to-transparent",
    "accentColor": "emerald"
  },
  {
    "id": "cpu-scheduler",
    "title": "Energy-Efficient CPU Scheduling",
    "category": "Systems & Algorithms",
    "period": "Mar 2026",
    "featured": true,
    "tagline": "A browser-based simulator with a C scheduling implementation.",
    "problem": "Conventional CPU scheduling algorithms (e.g. standard FCFS) lack awareness of dynamic power dissipation and core thermal saturation under varying queue densities.",
    "solution": "Compared a thermal-aware DVFS scheduler against FCFS using priority, burst time, and aging. Examined how lower energy use affected execution time.",
    "metrics": [
      {
        "label": "Lower energy consumption",
        "value": "≈19.86%",
        "detail": "Compared with FCFS in the project simulation."
      }
    ],
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript",
      "C",
      "CPU Scheduling",
      "DVFS"
    ],
    "github": "https://github.com/rockabhishekak/Operating_Systems_Project",
    "gradient": "from-blue-500/20 via-indigo-500/10 to-transparent",
    "accentColor": "blue"
  }
];

export const certificationsData = [
  {
    "title": "Database Management System Part - 1",
    "issuer": "Infosys Springboard",
    "date": "Jul 2026",
    "category": "Database Engineering",
    "url": "https://drive.google.com/file/d/1Lfz-6tTagBdFQrD_TLZh7gJUFcC_fwFg/view"
  },
  {
    "title": "Programming Using C++",
    "issuer": "Infosys Springboard",
    "date": "Aug 2025",
    "category": "Systems & Algorithms",
    "url": "https://drive.google.com/file/d/1rGZA7YCt8MThJJy9SoneLpk3rWNfSrox/view"
  },
  {
    "title": "React.js MOOC (Proctored Examination)",
    "issuer": "Tech Veda",
    "date": "Mar 2025",
    "category": "Frontend Development",
    "url": "https://drive.google.com/file/d/1DQJ_CavpxwAPK3DLCXYSmZsqSGZJTAy9/view"
  },
  {
    "title": "C Programming (Proctored Examination)",
    "issuer": "Coding Tantra",
    "date": "Jan 2025",
    "category": "Systems Programming",
    "url": "https://drive.google.com/file/d/1nlSViAyENHr64ncjYUTcAMrtz7QCGbS4/view"
  },
  {
    "title": "UI/UX Design & Prototyping for Web & Mobile",
    "issuer": "Lovely Professional University (LPU)",
    "date": "Jun - Jul 2026",
    "category": "Training · Grade A",
    "url": "https://drive.google.com/file/d/184h6n9Gb9TNyjlUXueOgqviLl0JlJum3/view"
  }
];

export const educationData = [
  {
    "degree": "Bachelor of Technology — Computer Science and Engineering",
    "institution": "Lovely Professional University",
    "location": "Phagwara, Punjab",
    "period": "Aug 2024 — Present",
    "score": "CGPA: 8.69 / 10.0",
    "highlights": [
      "Core Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Object-Oriented Programming.",
      "Completed intensive UI/UX Design & Prototyping training with Grade A certification.",
      "Practical engineering projects applied directly to systems simulation and modern full-stack web platforms."
    ]
  },
  {
    "degree": "Senior Secondary (Intermediate)",
    "institution": "Central H/S Cum Inter College",
    "location": "Siwan, Bihar",
    "period": "Apr 2020 — Mar 2022",
    "score": "Percentage: 73.60%",
    "highlights": []
  },
  {
    "degree": "Secondary School Examination (Matriculation)",
    "institution": "DAV High School",
    "location": "Siwan, Bihar",
    "period": "Apr 2019 — Mar 2020",
    "score": "Percentage: 84.20%",
    "highlights": []
  }
];
