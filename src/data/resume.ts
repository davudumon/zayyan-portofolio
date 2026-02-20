export const personalInfo = {
    name: "Nawwaf Zayyan M.",
    title: "Back-End & Data Enthusiast",
    email: "nawwafzayyan27@gmail.com",
    location: "Kartasura, Sukoharjo, Indonesia",
    github: "https://github.com/davudumon",
    linkedin: "https://www.linkedin.com/in/nawwaf-zayyan-musyafa-aaa2b6326/",
    summary:
        "I am an undergraduate Software Engineering student at Vocational School, Gadjah Mada University, Yogyakarta, Indonesia. I have a strong interest in backend development and possess both technical and soft skills that support my growth in this field. I am eager to enhance my skills and gain hands-on experience through organizational activities, volunteering, and internship opportunities.",
};

export const skills = {
    programming: ["Python", "Java", "PHP", "JavaScript"],
    frameworks: ["Next.js", "React.js", "Laravel", "NestJS", "Pandas", "NumPy", "scikit-learn"],
    databases: ["MySQL", "Oracle"],
    tools: ["Git", "GitHub", "VS Code", "Docker"],
    other: ["RESTful APIs", "Data Analysis", "MVC Architecture"],
};

export type Project = {
    title: string;
    role: string;
    category: "web" | "ml";
    date: string;
    description: string[];
    techStack: string[];
    github?: string;
    colab?: string;
    kaggle?: string;
};

export const projects: Project[] = [
    {
        title: "AI Driven Talent Matching (CV Analysis)",
        role: "Back-End Developer",
        category: "web",
        date: "Jan 2025",
        description: [
            "Developed backend architecture for an AI-powered recruitment system using NestJS with modular + layered design principles",
            "Implemented secure JWT-based authentication and role-based access control using Passport.js",
            "Integrated AI-powered CV analysis using Google Gemini to extract candidate info and compute match scores",
            "Implemented secure PDF CV upload handling and cloud storage with Supabase",
            "Developed comprehensive API documentation using Swagger/OpenAPI",
        ],
        techStack: ["NestJS", "Passport.js", "Google Gemini", "Supabase", "Swagger"],
        github: "https://github.com/davudumon/ai-recruitment-backend",
    },
    {
        title: "SIWASIS (Sistem Informasi Keuangan Wasis)",
        role: "Back-End Developer",
        category: "web",
        date: "Nov 2025",
        description: [
            "Developed the backend architecture for a web-based citizen information management system using Laravel",
            "Developed RESTful APIs for dynamic dashboards with real-time financial summaries and analytics",
            "Integrated secure file upload and download features for financial reports",
            "Implemented role-based authentication and authorization",
            "Built modules for financial management, document management, and community news publishing",
        ],
        techStack: ["Laravel", "MySQL", "RESTful APIs"],
        github: "https://github.com/davudumon/siwasis",
    },
    {
        title: "CAV Store",
        role: "Full Stack Developer",
        category: "web",
        date: "April 2025",
        description: [
            "Designed and developed an online shopping platform with native PHP, MySQL, HTML, CSS, and JavaScript",
            "Supported both admin and user roles with responsive front-end interfaces",
            "Focus on clean UI design, usability, and maintainability",
        ],
        techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/davudumon/PPW1_B1/tree/main/project_akhir_ppw",
    },
    {
        title: "ML - Weather Prediction",
        role: "Data Science",
        category: "ml",
        date: "Jan 2025",
        description: [
            "Built a weather classification model to predict weather conditions (Sunny, Rainy, Cloudy)",
            "Preprocessed and analyzed meteorological data using Pandas and NumPy",
            "Implemented classification algorithms using scikit-learn with performance metrics",
        ],
        techStack: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
        kaggle: "https://www.kaggle.com/code/nawwafzayyanmusyafa/weather-prediction-by-zayyan",
    },
    {
        title: "ML - Titanic Survivor Prediction",
        role: "Data Science",
        category: "ml",
        date: "Jan 2025",
        description: [
            "Built a Titanic survival prediction model using Logistic Regression",
            "Classified passenger survival based on demographic and travel features",
            "Applied train-test split and performance metrics such as accuracy and confusion matrix",
        ],
        techStack: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
        kaggle: "https://www.kaggle.com/code/nawwafzayyanmusyafa/titanic-survived-prediction",
    },
    {
        title: "ML - Student Score Prediction",
        role: "Data Science",
        category: "ml",
        date: "Jan 2025",
        description: [
            "Built a student score prediction model using Linear Regression",
            "Estimated exam scores based on the number of study hours",
            "Visualized study time vs performance trends using Matplotlib",
        ],
        techStack: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
        kaggle: "https://www.kaggle.com/code/nawwafzayyanmusyafa/student-score-prediction-zayyan",
    },
    {
        title: "ML - Salary Prediction",
        role: "Data Science",
        category: "ml",
        date: "Nov 2025",
        description: [
            "Built salary prediction using Linear Regression to estimate salaries based on experience",
            "Preprocessed and visualized data using Pandas, NumPy, and Matplotlib",
            "Demonstrated understanding of supervised learning and regression analysis",
        ],
        techStack: ["Python", "Pandas", "NumPy", "scikit-learn", "Matplotlib"],
        colab: "https://colab.research.google.com/drive/1gTPMS9jS1AeUGxOpaZoC-JNHAqy95axF?usp=sharing",
    },
];

export type Experience = {
    title: string;
    organization: string;
    role: string;
    date: string;
    description: string[];
};

export const experiences: Experience[] = [
    {
        title: "Teaching Assistant",
        organization: "Praktikum Pemrograman Komputer",
        role: "Teaching Assistant",
        date: "Aug 2025 - Dec 2025",
        description: [
            "Assisted lecturers in delivering weekly programming lab sessions to first-year students",
            "Guided students in understanding fundamental programming concepts and debugging code",
            "Evaluated assignments, practical exams, and lab submissions with consistency and fairness",
            "Communicated effectively with students to address questions and provide academic guidance",
        ],
    },
    {
        title: "Staff of Public Relation and Publication",
        organization: "LIGA TRPL 2025",
        role: "Staff of PR & Publication",
        date: "Oct 2025 - Nov 2025",
        description: [
            "Managed external communication through social media and digital platforms",
            "Created and published content to increase audience awareness and participation",
            "Contributed to event documentation including broadcast messages and social media",
        ],
    },
    {
        title: "Sub-Coordinator of Logistic & Consumption",
        organization: "Tech Enthusiast Day (TED)",
        role: "Sub-Coordinator",
        date: "Sep 2025 - Nov 2025",
        description: [
            "Assisted in managing and distributing equipment for the event",
            "Supported budgeting and resource planning for smooth operations",
            "Helped identify and communicate with suppliers to meet quality standards",
        ],
    },
    {
        title: "Staff of Public Relation and Publication",
        organization: "ASSETS (Association of Software Engineering Student)",
        role: "Staff of PR & Publication",
        date: "Mar 2025 - Present",
        description: [
            "Manage internal and external communication to strengthen organizational public image",
            "Created and published content to promote programs and events",
            "Engaged members through social media to enhance participation",
        ],
    },
];

export const education = [
    {
        degree: "Diploma of Software Engineering Technology",
        institution: "Universitas Gadjah Mada",
        year: "2024 - Present",
        gpa: "3.82",
    },
    {
        degree: "Mathematics and Science",
        institution: "SMA Negeri 4 Surakarta",
        year: "Graduated",
    },
];

export const certifications = [
    "Top 4 Monthly Backend Hacker at GDGoC — January 2026",
    "2nd Place of National Scientific Paper Competition at Universitas Bengkulu — 2025",
];
