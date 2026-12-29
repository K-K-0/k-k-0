const github = 'https://github.com/K-K-0'

export const profile = {
  name: 'Aditya Yadav',
  headline: 'I build AI systems that ship.',
  intro:
    'I’m Aditya, an AI/ML engineer working on agentic RAG, AI agents and transformer-based NLP. On my RAG platform, I cut response time from about 14 seconds to 2–3 seconds.',
  about:
    'I build machine learning, deep learning and generative AI applications with Python, LangGraph, PyTorch and Hugging Face. I care about what happens after the prototype: tracing with LangSmith, finding latency bottlenecks, and deploying with FastAPI, Docker and AWS. I’m studying Data Science and Applications at IIT Madras, graduating in 2028.',
  email: 'aadityyadav1@gmail.com',
  github,
  linkedin: 'https://www.linkedin.com/in/k-k-0-/',
}

export const pipeline = [
  ['Query Rewriting', 'An LLM rewrites the question so retrieval has more to work with.'],
  ['Hybrid Retrieval', 'ChromaDB semantic search and BM25 keyword search run together for higher recall.'],
  ['Metadata Filtering', 'Metadata extracted by an LLM during ingestion narrows the search.'],
  ['Cross-Encoder Reranking', 'A cross-encoder reorders the retrieved chunks by relevance.'],
  ['Document Grading', 'An LLM checks whether the documents contain enough information.'],
  ['Answer Generation', 'A LangGraph workflow writes the answer from the retrieved context.'],
  ['Observability', 'LangSmith traces each step to expose failures and latency bottlenecks.'],
]

export const experience = [
  {
    title: 'AI/ML Engineer (Projects & Open Source)',
    when: '2025 – Present',
    text:
      'Built agentic RAG systems, AI agents and NLP applications, and deployed AI services with Docker on AWS EC2.',
  },
]

export const skills = [
  ['Generative AI', ['LLMs', 'RAG', 'AI Agents', 'Prompt Engineering', 'LangChain', 'LangGraph', 'LangSmith']],
  ['Machine and deep learning', ['Supervised Learning', 'Classification', 'Regression', 'Feature Engineering', 'Model Evaluation', 'PyTorch', 'Hugging Face Transformers', 'Neural Networks', 'Fine-tuning', 'Transfer Learning', 'Scikit-learn']],
  ['Vector search', ['ChromaDB', 'Vector Embeddings', 'Semantic Search', 'Hybrid Search', 'BM25', 'Cross-Encoder Reranking', 'Metadata Filtering']],
  ['Languages, backend and tools', ['Python', 'SQL', 'FastAPI', 'REST APIs', 'Docker', 'AWS EC2', 'Pandas', 'NumPy', 'Git', 'GitHub', 'Linux', 'Streamlit', 'Jupyter Notebook']],
]

export const projects = [
  {
    title: 'Production-Ready Agentic RAG Platform',
    tags: 'Python, LangChain, LangGraph, LangSmith, FastAPI, ChromaDB, BM25, Docker, AWS EC2',
    text: 'Question answering across multiple PDFs, driven by an agent workflow.',
    stats: [
      ['2–3 sec', 'Response time, down from about 14'],
      ['~80%', 'Lower latency'],
    ],
    points: [
      'Hybrid retrieval with ChromaDB, BM25 and cross-encoder reranking.',
      'LangGraph workflow for query rewriting, document grading and answer generation.',
      'Automated PDF ingestion: chunking, embeddings, metadata extraction and indexing.',
      'LangSmith tracing to monitor retrieval quality and latency.',
      'FastAPI backend, containerized with Docker and deployed on AWS EC2.',
    ],
    link: `${github}/RAG-Agent`,
    demo: 'https://rag-agent-eight-wine.vercel.app',
  },
  {
    title: 'Smart MCQ Solver',
    tags: 'Python, PyTorch, Hugging Face, DistilBERT, DeBERTa-v3, Streamlit',
    text: 'Ranks the top three answers to a multiple-choice question.',
    stats: [
      ['0.989', 'Validation MAP@3 (DeBERTa-v3)'],
      ['0.75062', 'Kaggle leaderboard score'],
    ],
    points: [
      'Compared Transformer Encoder, DistilBERT and DeBERTa-v3 models.',
      'Built the pipeline from preprocessing and tokenization to fine-tuning and inference.',
      'Deployed as an interactive Streamlit app.',
    ],
    link: `${github}/GenAI-Project`,
    demo: 'https://genai-mcq-solver-3yazqtxa59h4hkdg2wcz6b.streamlit.app/',
  },
  {
    title: 'AI Newsletter Agent',
    tags: 'LangGraph, AI Agents, LLMs, Tool Calling',
    text: 'An agent that researches, summarizes, reviews and writes AI newsletters.',
    points: [
      'Autonomous planning and execution.',
      'Multi-agent workflow orchestration.',
      'Human-in-the-loop mode.',
    ],
    link: `${github}/News-Agent`,
  },
  {
    title: 'Comment Category Prediction System',
    tags: 'Scikit-learn, NLP, Text Classification',
    text: 'Sorts user comments into categories with classical machine learning.',
    points: [
      'Text preprocessing and feature engineering.',
      'Trained multiple classification models.',
      'Evaluated with precision, recall and F1-score.',
    ],
    link: 'https://drive.google.com/file/d/1NMBEGlkx5rsxiIolbzEJZbV3dqaMKx6c/view?usp=sharing',
  },
]

export const deployment = [
  ['Docker + AWS EC2', 'Containerized and deployed the Agentic RAG platform.'],
  ['FastAPI', 'REST APIs serving AI applications.'],
  ['Streamlit', 'Interactive app for the Smart MCQ Solver.'],
  ['LangSmith', 'Tracing, debugging and evaluation of agent workflows.'],
  ['GitHub', 'Version control and open-source hosting.'],
]

export const education = [
  {
    degree: 'Bachelor of Science in Data Science and Applications',
    where: 'IIT Madras (Online), 2024 – 2028 (expected)',
  },
]

export const certifications = [
  'Diploma in Data Science and Applications, IIT Madras',
  'Diploma in Programming, IIT Madras',
]