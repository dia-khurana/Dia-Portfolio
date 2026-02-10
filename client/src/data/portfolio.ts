import { Github, Linkedin, Mail, MapPin, Phone, Download } from "lucide-react";

export const portfolioData = {
  personal: {
    name: "Dia Khurana",
    title: "AI & ML Engineer",
    tagline: "Specializing in NLP, Generative AI, and Cloud Solutions",
    email: "diakhurana123@gmail.com",
    phone: "+91-9968342230",
    location: "New Delhi, India",
    profileImage: "/images/profile.png",
    resumeUrl: "/Dia_Khurana_Resume.pdf",
    social: {
      linkedin: "https://www.linkedin.com/in/dia-khurana/", // Placeholder based on request
      github: "https://github.com/", // Placeholder
    },
    about: "Aspiring Technical Solutions Consultant with strong foundations in conversational AI, NLP, and cloud-based ML systems. Passionate about building and deploying chatbot and virtual agent solutions, collaborating with cross-functional teams, and translating business requirements into scalable, customer-focused AI implementations. Seeking to grow with Google Cloud by enabling enterprises to solve real-world problems using conversational AI and emerging technologies.",
  },
  experience: [
    {
      title: "AI & ML Intern",
      company: "1EQ PVT. LTD.",
      location: "Gurgaon (On-site)",
      period: "Jun 2025 – Dec 2025",
      description: [
        "Built and deployed LLM-based conversational AI components, including chatbot-style interfaces and intelligent question-answering systems.",
        "Designed NLP pipelines for intent detection, text classification, summarization, and semantic search over unstructured content.",
        "Developed RAG-based systems combining embeddings, retrieval, and prompt orchestration to improve response accuracy and grounding.",
        "Supported deployment of AI services on cloud environments and contributed to testing, monitoring, and documentation."
      ]
    }
  ],
  education: [
    {
      degree: "Integrated B.Tech + M.Tech in AIML",
      institution: "Amity University Haryana",
      period: "2021 - 2026",
      details: "CGPA: 9.32. High Academic Performance reflecting strong fundamentals."
    }
  ],
  projects: [
    {
      title: "EduContext AI",
      period: "Jul '25",
      description: "Built a chatbot-style semantic search system using LLMs and RAG for educational content. Enabled contextual question answering with high retrieval accuracy over large text datasets.",
      tech: ["LLMs", "RAG", "Semantic Search", "NLP"],
      link: "#"
    },
    {
      title: "TradeEase Engine",
      period: "May '24",
      description: "Designed AI workflows to automate document understanding and information extraction from enterprise data.",
      tech: ["AI Workflows", "Document Understanding", "Automation"],
      link: "#"
    },
    {
      title: "AgriBot",
      period: "Feb '25",
      description: "Developed an AI-powered virtual assistant with multilingual NLP support and ML-based recommendations. Focused on conversational interaction and real-world problem solving for end users.",
      tech: ["Multilingual NLP", "ML Recommendations", "Virtual Assistant"],
      link: "#"
    },
    {
      title: "AlgoARtistry",
      period: "Nov '24",
      description: "AR-based application for interactive visualization of data structures and algorithms.",
      tech: ["AR", "Data Structures", "Visualization"],
      link: "#"
    },
    {
      title: "Jambimony",
      period: "Sep '24",
      description: "AI-driven cultural exploration platform integrating AR/VR, real-time insights, and conversational AI.",
      tech: ["AR/VR", "Conversational AI", "Real-time Insights"],
      link: "#"
    }
  ],
  skills: {
    technical: [
      "Python", "R", "TensorFlow", "PyTorch", "Scikit-Learn", "Keras", 
      "NLP", "Dialogflow", "RAG", "LLMs", "Generative AI"
    ],
    cloud_tools: [
      "AWS", "Google Cloud Platform (GCP)", "Docker", "Git", "CI/CD", 
      "Hadoop", "Jupyter", "Unity", "Vuforia"
    ],
    soft: [
      "Leadership", "Team Collaboration", "Communication", 
      "Adaptability", "Critical Thinking"
    ]
  },
  certifications: [
    { name: "Google Cloud Computing Foundations & Generative AI Certification", issuer: "GDSC" },
    { name: "5th FICCI AI India Conclave Workshop", issuer: "FICCI" },
    { name: "Industrial Visit Certification", issuer: "Network Bulls" },
    { name: "Google Cloud Skills Boost in Generative AI Fundamentals", issuer: "Google Cloud" }
  ],
  achievements: [
    {
      title: "2nd Runner-Up at INNOVERSE'36",
      description: "36Hrs National Level Hackathon held at SGT University"
    },
    {
      title: "Top 5 at HACKMor",
      description: "36Hrs National Level Hackathon held at Manav Rachna University"
    }
  ],
  positions: [
    {
      role: "Technical Lead",
      org: "GeeksforGeeks Campus Mantri Team, Amity University Haryana",
      period: "Sep 2025 – Present"
    },
    {
      role: "Technical Lead",
      org: "Hack With India, Amity University Haryana",
      period: "Jan 2025 – Present"
    },
    {
      role: "AIML Lead",
      org: "Google Developer Group-ON Campus, AMITY University Haryana",
      period: "Sep 2024 – Sep 2025"
    },
    {
      role: "Hackathon Organizer",
      org: "INTELLIHACK (Intra-University Hackathon)",
      period: "Mar 2025"
    }
  ],
  gallery: [
    "/images/gallery/img1.jpg",
    "/images/gallery/img2.jpg",
    "/images/gallery/img3.jpg",
    "/images/gallery/img4.jpg",
    "/images/gallery/img5.jpg",
    "/images/gallery/img6.jpg",
    "/images/gallery/img7.jpg",
    "/images/gallery/img8.jpg",
    "/images/gallery/img9.jpg",
  ]
};
