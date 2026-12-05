export const profile = {
  name: 'Piyush Rawat',
  title: 'AI / ML Engineer',
  details: {
    location: 'Jalandhar, Punjab, India',
    university: 'Lovely Professional University',
    degree: 'B.Tech CSE (AI & ML)',
    graduation: 'June 2027',
    cgpa: '8.1 / 10',
  },
  contact: {
    email: 'Piyu14923072@gmail.com',
    phone: '+91-6396323908',
    linkedin: 'https://linkedin.com/in/piyush-rawat006',
    github: 'https://github.com/PiyushRw',
  },
};

export const experience = [
  {
    role: 'AI Intern', company: 'InternsElite', type: 'Remote', period: 'Dec 2024 – Mar 2025',
    summary: 'Built an NLP pipeline to extract and summarize data from SEC 10-K and 10-Q filings. Used text and numerical features to model financial trends.',
  },
  {
    role: 'ML Intern', company: 'Coincent', type: 'Remote', period: 'Jun 2024 – Aug 2024',
    summary: 'Built a movie recommender that used descriptions and genres. Compared films using bag-of-words features and cosine similarity.',
  },
];

export const projects = [
  {
    id: 'agentic-rag',
    title: 'Agentic RAG System',
    subtitle: 'Document search & question answering',
    period: 'Jan 2026 – Feb 2026',
    question: 'How do you answer questions over uploaded documents when the first search may miss the right passage?',
    approach: 'FAISS and BM25 produce separate rankings for meaning and keyword matches. Reciprocal rank fusion combines those rankings, then a reranker reorders the candidate passages.',
    decision: 'The graph checks whether the passages are relevant before generating an answer. It can rewrite the query and search again; if it still lacks context, it returns a no-context response.',
    workflow: ['Hybrid retrieval', 'Fuse & rerank', 'Check context', 'Answer, retry, or stop'],
    repo: 'https://github.com/PiyushRw/agentic-rag',
    evidence: '/tree/main/backend/graph',
    evidenceLabel: 'Query workflow',
    tags: 'Python / FAISS / BM25 / SQLite / Reflex',
  },
  {
    id: 'smart-file-manager',
    title: 'Smart File Manager',
    subtitle: 'Semantic file organization',
    period: 'Aug 2025 – Sep 2025',
    question: 'How do you sort mixed files by topic when a filename or extension tells only part of the story?',
    approach: 'Check the filename first, then a content sample if needed. Images go through OCR and audio or video through transcription. Files that do not match the query can still be grouped by extension.',
    decision: 'The category preview does not run semantic matching. Actual moves stage and verify the copy, publish it without replacing an existing file, and remove the source only after publication.',
    workflow: ['Check filename', 'Sample content', 'Match topic', 'Verify & move'],
    repo: 'https://github.com/PiyushRw/Smart_File_Manager',
    evidence: '/blob/main/README.md',
    evidenceLabel: 'Project documentation',
    tags: 'Python / Sentence Transformers / Whisper / EasyOCR / Tkinter',
  },
  {
    id: 'network-monitor',
    title: 'AI-Driven Network Monitor',
    subtitle: 'Traffic anomaly detection',
    period: 'Feb 2025 – Sep 2025',
    question: 'How do you flag unusual host traffic without alerting on every isolated spike?',
    approach: 'Sample host counters with psutil. Isolation Forest, One-Class SVM, and Local Outlier Factor vote on each window; the dashboard charts live traffic and stores alerts in SQLite.',
    decision: 'A majority vote marks an individual window as anomalous, but an alert requires consecutive windows to be flagged. The operator can inspect the event history later.',
    workflow: ['Sample counters', 'Vote per window', 'Check persistence', 'Record alert'],
    repo: 'https://github.com/PiyushRw/AI-driven-network-monitor',
    evidence: '/blob/master/ARCHITECTURE.md',
    evidenceLabel: 'Architecture notes',
    tags: 'Python / scikit-learn / PyQt5 / psutil / SQLite',
  },
];

export const skills = [
  'Python', 'C++', 'scikit-learn', 'PyTorch', 'TensorFlow', 'Transformers', 'FastAPI', 'Docker', 'MySQL', 'Git',
];

export const certifications = [
  'Google AI Essentials (Coursera), 2025',
  'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
  'Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1, 2025',
];
