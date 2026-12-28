const github = 'https://github.com/K-K-0'

export const profile = {
  name: 'Aditya Yadav',
  headline: 'Hi.....',
  intro:
    'I build production-ready AI systems powered by Large Language Models, Agentic AI workflows and Retrieval-Augmented Generation (RAG). My focus is on building scalable, deployable AI applications rather than just research prototypes.',
  about:
    "I'm an AI/ML Engineer passionate about Generative AI, LLMs and AI Agents. I enjoy solving real-world problems by building production-ready AI applications. My work includes designing Agentic RAG systems with LangGraph, developing transformer-based NLP applications, creating autonomous AI agents, and deploying AI services using Docker and AWS. I'm continuously learning modern AI engineering practices including evaluation, observability, and scalable deployment.",
  email: '24f1002052@ds.study.iitm.ac.in',
  github,
}

export const pipeline = [
  [
    'Query Rewriting',
    'LLM-powered query rewriting improves user questions before retrieval.',
  ],
  [
    'Hybrid Retrieval',
    'Combines ChromaDB semantic search with BM25 keyword search for higher recall.',
  ],
  [
    'Metadata Filtering',
    'Document metadata is extracted automatically to improve retrieval accuracy.',
  ],
  [
    'Cross-Encoder Reranking',
    'A Cross-Encoder reranks retrieved documents based on semantic relevance.',
  ],
  [
    'Document Grading',
    'LLM evaluates whether retrieved documents contain enough information.',
  ],
  [
    'Answer Generation',
    'LangGraph agent workflows generate accurate responses using retrieved context.',
  ],
  [
    'Observability',
    'LangSmith traces every step for debugging and performance optimization.',
  ],
]

export const experience = [
  {
    title: 'AI/ML Engineer (Projects & Open Source)',
    when: '2025 – Present',
    text:
      'Built multiple production-ready AI applications including Agentic RAG systems, autonomous AI agents, NLP applications, and deployed scalable AI services using Docker and AWS EC2.',
  },
]

export const skills = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'PyTorch',
  'Scikit-learn',
  'Transformers',
  'Hugging Face',
  'Large Language Models (LLMs)',
  'Generative AI',
  'Prompt Engineering',
  'RAG',
  'Agentic AI',
  'LangChain',
  'LangGraph',
  'LangSmith',
  'FastAPI',
  'ChromaDB',
  'BM25',
  'Cross-Encoder Reranking',
  'Sentence Transformers',
  'Vector Databases',
  'Docker',
  'AWS EC2',
  'Git',
  'GitHub',
  'Linux',
  'Streamlit',
]

export const projects = [
  {
    title: 'Production-Ready Agentic RAG Platform',
    tags:
      'Python • LangChain • LangGraph • FastAPI • ChromaDB • BM25 • Cross-Encoder • LangSmith • Docker • AWS EC2',

    text:
      'Built a production-ready Retrieval-Augmented Generation platform capable of answering questions across multiple PDFs using intelligent agent workflows.',

    stats: [
      ['2-3 sec', 'Average Response Time'],
      ['Hybrid', 'Retrieval Pipeline'],
      ['100%', 'Dockerized Deployment'],
    ],

    points: [
      'Implemented Hybrid Retrieval using ChromaDB vector search + BM25 keyword search.',
      'Built LangGraph agent workflows with query rewriting, document grading and answer generation.',
      'Implemented automatic metadata extraction for smarter retrieval.',
      'Integrated Cross-Encoder reranking for improved search relevance.',
      'Used LangSmith for tracing, evaluation and debugging agent workflows.',
      'Developed FastAPI backend with production-ready architecture.',
      'Containerized using Docker and deployed on AWS EC2.',
    ],

    link: `${github}/RAG-Agent`,
  },

  {
    title: 'Smart MCQ Solver',
    tags:
      'Python • PyTorch • Hugging Face • DistilBERT • DeBERTa-v3 • Streamlit',

    text:
      'Built a transformer-based intelligent MCQ solving system by comparing multiple transformer architectures for question answering.',

    stats: [
      ['0.989', 'Validation MAP@3'],
      ['0.75062', 'Kaggle Score'],
    ],

    points: [
      'Compared Transformer Encoder, DistilBERT and DeBERTa-v3 models.',
      'Fine-tuned transformer models on educational QA datasets.',
      'Built an interactive Streamlit interface.',
      'Achieved competitive Kaggle leaderboard performance.',
    ],

    link: `${github}/GenAI-mcq-solver`,
  },

  {
    title: 'AI Newsletter Agent',
    tags:
      'LangGraph • AI Agents • LLMs • Workflow Automation • Tool Calling',

    text:
      'Developed an autonomous AI agent that researches, summarizes, reviews and generates AI newsletters using multi-step agent workflows.',

    points: [
      'Autonomous planning and execution.',
      'Multi-agent workflow orchestration.',
      'Research, summarization and review pipeline.',
      'Human-in-the-loop execution mode.',
    ],

    link: `${github}/News-Agent`,
  },

  {
    title: 'Comment Category Prediction System',
    tags:
      'Machine Learning • NLP • Scikit-learn • Text Classification',

    text:
      'Built an NLP-based text classification system to automatically categorize user comments using classical machine learning techniques.',

    points: [
      'Performed text preprocessing and feature engineering.',
      'Trained multiple ML classification models.',
      'Evaluated using precision, recall and F1-score.',
    ],

    link: `https://drive.google.com/file/d/1NMBEGlkx5rsxiIolbzEJZbV3dqaMKx6c/view?usp=sharing`,
  },
]

export const deployment = [
  [
    'Docker + AWS EC2',
    'Containerized and deployed the complete Agentic RAG platform.',
  ],
  [
    'FastAPI',
    'Production-ready REST APIs serving AI applications.',
  ],
  [
    'Streamlit',
    'Interactive deployment for the Smart MCQ Solver.',
  ],
  [
    'LangSmith',
    'Tracing, debugging and evaluation of agent workflows.',
  ],
  [
    'GitHub',
    'Version control and open-source project hosting.',
  ],
]

export const education = [
  {
    degree: 'Bachelor of Science in Data Science and Application',
    where: 'IIT M (Online) | 2024 – 2028',
  },
]