export const profile = {
  name: "Kishor C.",
  role: "Computer Science Engineer · AI & ML",
  headline: "Building intelligent solutions through code.",
  intro: "I'm a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building useful applications, exploring emerging technologies, and solving real-world problems through software.",
  location: "Mysore, Karnataka, India",
  email: "Kishorcnayak@gmail.com",
  github: "https://github.com/Kishornayak2006",
  githubUser: "Kishornayak2006",
  linkedin: "https://linkedin.com/in/kishornayak2006",
  leetcode: "https://leetcode.com/kishornayak2006",
  resume: "/Kishor_C_Resume.pdf",
  education: [
    { period: "2023 – Expected 2027", title: "Bachelor of Engineering", place: "ATME College of Engineering, Mysore", detail: "Computer Science and Engineering (AI & ML) · 7.62 CGPA (up to 6th semester)" },
    { period: "2021 – 2023", title: "Pre-University Course", place: "MMK Independent PU College, Thumbasoge, Mysore", detail: "PCMB · 79.17%" },
    { period: "2016 – 2021", title: "SSLC", place: "Adarsha Vidyalaya (RMSA), H.D. Kote", detail: "79.84%" }
  ],
  certifications: [
    "Programming Fundamentals using Python – Part 1 · Infosys Springboard",
    "Python for Data Science · Infosys Springboard",
    "Software Engineering Job Simulation · J.P. Morgan"
  ],
  languages: ["English (Professional)", "Kannada (Native)", "Hindi (Limited)"]
};

export const skillGroups = [
  { name: "Programming", skills: ["Python", "C", "JavaScript", "Dart", "SQL"] },
  { name: "Frontend", skills: ["Flutter", "React.js", "HTML", "CSS"] },
  { name: "Backend", skills: ["FastAPI", "Node.js", "REST APIs", "JWT Authentication"] },
  { name: "AI / Machine Learning", skills: ["Face Recognition", "OpenCV", "scikit-learn", "Pandas", "Hugging Face"] },
  { name: "Cloud & Databases", skills: ["AWS S3", "PostgreSQL", "Firebase", "MongoDB", "MySQL"] },
  { name: "Developer Tools", skills: ["Git", "GitHub", "Docker", "Postman", "Kali Linux", "Arduino"] }
];

export const projects = [
  {
    name: "Pixora",
    subtitle: "AI Event Photo Discovery Platform · SaaS",
    description: "A platform designed to help event guests find their photos through QR-based gallery access and AI-powered face matching. The project includes a photographer dashboard, guest web experience, and backend APIs.",
    stack: ["Flutter", "React.js", "Node.js", "FastAPI", "PostgreSQL", "AWS S3", "Docker"],
    github: "https://github.com/Kishornayak2006/Pixora",
    featured: true,
    type: "AI · Full stack",
    icon: "✳"
  },
  {
    name: "MotoMesh",
    subtitle: "Real-Time Group Ride Navigation & Voice Communication",
    description: "A cross-platform application for motorcycle group rides with live location sharing, turn-by-turn navigation, leader-based coordination, and peer-to-peer voice communication.",
    stack: ["Flutter", "Firebase", "OpenStreetMap", "OSRM", "WebRTC"],
    github: "https://github.com/Kishornayak2006/MotoMesh",
    featured: true,
    type: "Mobile · Real time",
    icon: "⌁"
  },
  {
    name: "IntelliSignal AI",
    subtitle: "Emergency-Priority Traffic Management",
    description: "An AI-driven traffic intersection controller that detects emergency vehicles with YOLOv8 and prioritizes their passage across a four-lane scenario. The resume reports 60+ FPS and 45% lower latency on RTX 40-series GPUs.",
    stack: ["Python", "YOLOv8", "CUDA", "Computer Vision"],
    github: "https://github.com/Kishornayak2006/IntelliSignal-with-Emergency-Priority",
    featured: true,
    type: "AI · Computer vision",
    icon: "◉"
  },
  {
    name: "Traffic Accident Severity Prediction",
    subtitle: "Machine Learning Model",
    description: "A multi-class classification model using feature engineering, with a Streamlit web application for interactive predictions using a Kaggle dataset.",
    stack: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    github: "https://github.com/Kishornayak2006/Traffic_accident_severity_prediction_",
    demo: "https://traffic-accident-severity-prediction-s.streamlit.app/",
    type: "Machine learning",
    icon: "⌗"
  },
  {
    name: "MYSITY MAP",
    subtitle: "Real-Time Navigation App",
    description: "A Flutter navigation application with GPS tracking, route optimization, Firebase road-safety updates, speed-breaker alerts, and voice-guided navigation.",
    stack: ["Flutter", "Firebase", "OpenStreetMap", "OSRM"],
    github: "https://github.com/Kishornayak2006/MYSITY-Map",
    type: "Mobile · Maps",
    icon: "⌖"
  },
  {
    name: "Result Vault",
    subtitle: "Offline Academic Record Manager",
    description: "An offline-first Flutter application for managing academic records and semester results.",
    stack: ["Flutter"],
    github: "https://github.com/Kishornayak2006/Result-Vault",
    type: "Mobile application",
    icon: "▤"
  },
  {
    name: "Real-Time Social Media Sentiment Analysis",
    subtitle: "NLP Pipeline",
    description: "A real-time natural language processing pipeline for sentiment analysis of social media data using transformer models.",
    stack: ["Python", "Hugging Face Transformers", "NLP"],
    type: "AI · NLP",
    icon: "◌"
  }
];