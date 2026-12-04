export const profile = {
  name: "Piyush Rawat",
  title: "AI / ML Engineer",
  tagline: "I build document search, semantic file tools, and applied machine learning systems.",
  bio: [
    "I'm a Computer Science student specializing in Artificial Intelligence & Machine Learning at Lovely Professional University, Jalandhar. My passion lies at the intersection of data, algorithms, and real-world impact.",
    "From building real-time DDoS detection systems to creating NLP-powered file organizers, I thrive on turning complex problems into elegant, automated solutions. I work across the full ML pipeline — from data preprocessing and feature engineering to model deployment with FastAPI and Docker.",
    "When I'm not training models, I'm exploring MLOps practices, contributing to open source, and staying current with the latest breakthroughs in AI research."
  ],
  details: {
    location: "Jalandhar, Punjab, India",
    university: "Lovely Professional University",
    degree: "B.Tech CSE (AI & ML)",
    graduation: "June 2027",
    cgpa: "8.1 / 10"
  },
  contact: {
    email: "Piyu14923072@gmail.com",
    phone: "+91-6396323908",
    linkedin: "https://linkedin.com/in/piyush-rawat006",
    github: "https://github.com/PiyushRw"
  }
};

export const experience = [
  {
    id: 1,
    role: "AI Intern",
    company: "InternsElite",
    type: "Remote",
    period: "Dec 2024 – Mar 2025",
    bullets: [
      "Built an NLP pipeline to extract, preprocess, and analyze financial data from SEC 10-K and 10-Q reports of multinational corporations",
      "Developed machine learning models to predict financial trends and business performance using extracted textual and numerical features",
      "Automated document parsing, feature engineering, and report summarization to improve financial analysis efficiency",
      "Applied text preprocessing, TF-IDF vectorization, and Transformers (BERT/FinBERT) for semantic document understanding"
    ],
    tags: ["Python", "NLP", "Scikit-learn", "Pandas", "NumPy", "Transformers", "Matplotlib", "TF-IDF", "FinBERT"]
  },
  {
      id: 2,
      role: "ML Intern",
      company: "Coincent",
      type: "Remote",
      period: "Jun 2024 – Aug 2024",
      bullets: [
        "Developed an NLP-based movie recommendation system using movie descriptions, genres, and user preferences to generate personalized recommendations",
        "Applied text preprocessing, Bag of Words (CountVectorizer), and cosine similarity to identify semantically similar movies",
        "Optimized recommendation quality through feature engineering and model evaluation, improving relevance and search efficiency",
        "Built scalable data pipelines for model training, evaluation, and automated retraining workflows"
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "NLTK", "Bag of Words", "CountVectorizer", "Cosine Similarity", "Matplotlib"]
    }
];

export const projects = [
  {
    id: 1,
    title: "Agentic RAG System",
    subtitle: "Document search and question answering",
    period: "Jan 2026 – Feb 2026",
    description: "Answers questions over uploaded documents. The retrieval pipeline rewrites queries, combines FAISS and BM25 rankings, and reranks passages before checking whether the evidence supports an answer.",
    repo: "https://github.com/PiyushRw/agentic-rag",
    tags: ["Python", "FAISS", "BM25", "SQLite", "Reflex"]
  },
  {
    id: 2,
    title: "Smart File Manager",
    subtitle: "Semantic file organization",
    period: "Aug 2025 – Sep 2025",
    description: "Sorts files by extension or a text query. It checks filenames first and extracts content when needed, using OCR for images and transcription for audio and video.",
    repo: "https://github.com/PiyushRw/Smart_File_Manager",
    tags: ["Python", "Sentence Transformers", "Whisper", "EasyOCR", "Tkinter"]
  },
  {
    id: 3,
    title: "AI-Driven Network Monitor",
    subtitle: "Traffic anomaly detection",
    period: "Feb 2025 – Sep 2025",
    description: "Charts host traffic and flags sustained anomalies. An ensemble votes across consecutive windows, and the dashboard records alerts in SQLite for later review.",
    repo: "https://github.com/PiyushRw/AI-driven-network-monitor",
    tags: ["Python", "scikit-learn", "PyQt5", "psutil", "SQLite"]
  }
];

export const skills = [
  {
    category: "Languages",
    icon: "</>",
    items: ["C++", "Python"]
  },
  {
    category: "Frameworks & Libraries",
    icon: "⚙",
    items: ["TensorFlow", "Keras", "Scikit-learn", "Transformers", "NLTK", "FastAPI", "LangChain"]
  },
  {
    category: "Tools & Platforms",
    icon: "⛓",
    items: ["MySQL", "Pandas", "NumPy", "Matplotlib", "Docker", "Git", "GitHub"]
  },
  {
    category: "Soft Skills",
    icon: "◈",
    items: ["Problem-Solving", "Team Player", "Adaptability"]
  }
];

export const certifications = [
  {
    title: "Coursera Google AI Essentials",
    issuer: "Certificate",
    year: "2025"
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    issuer: "Certification",
    year: "2025"
  },
  {
    title: "Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1",
    issuer: "Certification",
    year: "2025"
  }
];

export const education = [
  {
    id: 1,
    category: "University",
    icon: "🎓",
    items: [
      "Lovely Professional University — B.Tech CSE (CGPA: 8.1) | Aug 2023 – Present"
    ]
  },
  {
    id: 2,
    category: "Intermediate",
    icon: "🏫",
    items: [
      "Army Public School No.2 — Intermediate (83%) | Apr 2022 – Mar 2023"
    ]
  },
  {
    id: 3,
    category: "Matriculation",
    icon: "🏫",
    items: [
      "Army Public School No.2 — Matriculation (83%) | Apr 2020 – Mar 2021"
    ]
  }
];