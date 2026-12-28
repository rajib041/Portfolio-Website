// Leave a link empty until it is ready to share.
export const profile = {
  name: 'Rajib Gupta',
  // Set this to an empty string to show the architecture illustration.
  photo: '/profile.jpeg',
  headline: 'Backend-focused Software Engineer',
  location: 'Kolkata, India',
  degree: 'B.Tech in Information Technology',
  college: 'Guru Nanak Institute of Technology',
  graduation: '2027',
  bio: 'I’m an IT student building backend systems and REST APIs. I’m looking for Software Development Engineer roles.',
  github: 'https://github.com/rajib041',
  linkedin: 'https://www.linkedin.com/in/rajib-gupta-42b1b8268/',
  email: 'rajibgupta905@gmail.com',
  resume: '/Resume.pdf'
}

export const sections = [
  ['about', 'About', 'GET', '/about'],
  ['skills', 'Skills', 'GET', '/stack'],
  ['projects', 'Projects', 'GET', '/projects'],
  ['certificates', 'Certificates', 'GET', '/certificates'],
  ['contact', 'Contact', 'POST', '/contact']
]

export const languages = ['Java', 'JavaScript']
export const layers = [
  {
    name: 'Client', tools: 'React.js · HTML · CSS · Bootstrap',
    detail: 'The browser displays the interface, collects input and sends requests to the server.'
  },
  {
    name: 'Server', tools: 'Node.js · Express.js · REST APIs',
    detail: 'Express routes incoming requests to JavaScript functions. The server validates the input and returns an HTTP response.'
  },
  {
    name: 'Database', tools: 'MongoDB · MySQL',
    detail: 'MongoDB stores documents, while MySQL organizes related data into tables. PrepAI uses MongoDB.'
  },
  {
    name: 'AI layer', tools: 'Google Gemini GenAI SDK',
    detail: 'PrepAI uses Gemini for AI-assisted interview preparation. The backend can call the SDK without exposing its API key in the browser.'
  }
]

export const projects = [
  {
    name: 'NovaCart Policy RAG Assistant', alias: 'RAG Assistant', role: 'Backend & Generative AI Developer',
    summary: 'A Retrieval-Augmented Generation (RAG) application that answers user queries using information retrieved from the NovaCart Refund Policy PDF.',
    features: 'Automated PDF ingestion, semantic search, vector-based retrieval, context-grounded answer generation, hallucination guardrails and a 30-question evaluation suite.',
    tech: ['Node.js', 'LangChain', 'Pinecone', 'Groq', 'GPT-OSS-120B', 'multilingual-e5-large', 'pdf-parse', 'dotenv'],
    flow: ['PDF ingestion + text chunking', 'Vector embedding generation', 'Pinecone vector storage', 'User query + semantic search', 'Context retrieval', 'Grounded LLM response'],
    decisions: 'Used 1024-dimensional embeddings, cosine similarity, 500-character chunks with 100-character overlap, top-3 retrieval and zero-temperature LLM inference with strict context-only prompting to minimize hallucinations.',
    github: 'https://github.com/rajib041/NovaCart-Policy-RAG-Assistant'
  },
  {
    name: 'PrepAI', alias: 'Interview-Master', role: 'Backend & Generative AI Developer',
    summary: 'An AI-powered interview preparation platform that analyzes resumes against job descriptions to calculate role match scores, identify skill gaps and generate personalized preparation strategies.',
    features: 'Role match analysis, technical and behavioral interview question generation, STAR-based answers, day-wise preparation roadmaps, ATS-compliant resume generation and secure user authentication.',
    tech: ['React.js', 'Vite', 'SCSS', 'Axios', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Google Gemini GenAI SDK', 'Multer', 'pdf-parse', 'Puppeteer', 'Zod', 'JWT', 'Bcrypt'],
    flow: ['User authentication', 'Resume upload + job description', 'PDF text extraction', 'Gemini AI analysis + schema validation', 'Report persistence in MongoDB', 'Interview preparation dashboard + ATS resume export'],
    decisions: 'Implemented in-memory PDF processing, Zod-based structured AI response validation, HTTP-only cookie authentication, JWT blacklisting with 24-hour TTL, compound database indexing and fallback PDF rendering to improve security, reliability and performance.',
    github: 'https://github.com/rajib041/Interview-master', demo: 'https://interview-master-alpha.vercel.app/login'
  },

  {
    name: 'CommitHub', alias: 'Version Control & Collaboration Platform', role: 'Full-Stack Developer',
    summary: 'A GitHub-inspired full-stack version control and developer collaboration platform that enables users to manage repositories, track code revisions and visualize development activities.',
    features: 'Public and private repositories, commit history with short SHA hashes, line-by-line code diff visualization, interactive file browser, contribution heatmaps, live global search, audit logging and secure user authentication.',
    tech: ['React.js', 'Vite', 'React Router', 'CSS3', 'Lucide React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'JWT', 'Bcrypt', 'Vercel', 'Render'],
    flow: ['User authentication', 'Repository creation + visibility configuration', 'Code editing + revision tracking', 'Short SHA generation + commit persistence', 'Code diff visualization', 'Contribution tracking + repository management'],
    decisions: 'Implemented stateless JWT authentication with 24-hour expiration, bcrypt password hashing with 10 salt rounds, server-side repository access controls, timestamp-based short SHA generation, debounced search and modular REST API architecture to improve security, responsiveness and maintainability.',
    github: 'https://github.com/rajib041/CommitHub', demo: 'https://commit-hub-taupe.vercel.app/auth'
  },
  {
    name: 'IntelliGPT', alias: 'Multi-Provider AI Chat Platform', role: 'Full-Stack & Generative AI Developer',
    summary: 'A full-stack AI conversational platform that integrates multiple LLM providers through a unified interface with automatic API key detection and persistent conversation management.',
    features: 'Automatic AI provider detection, multi-model integration, word-by-word response streaming effect, rich Markdown rendering, syntax-highlighted code blocks, conversation history management, offline simulation and responsive dark-themed UI.',
    tech: ['React 19', 'Vite', 'CSS3', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'OpenRouter API', 'Groq API', 'Google Gemini API', 'OpenAI API', 'React Markdown', 'Highlight.js', 'Context API'],
    flow: ['User prompt input', 'Backend request processing', 'API key detection + AI provider routing', 'LLM response generation', 'Conversation persistence in MongoDB', 'Markdown rendering + streaming effect'],
    decisions: 'Implemented a unified multi-provider AI engine with automatic API key detection, offline simulation for API-independent testing, optimistic message updates, centralized state management, modular REST API architecture and persistent conversation storage to improve flexibility, responsiveness and maintainability.',
    github: 'https://github.com/rajib041/IntelliGPT', demo: 'https://intelli-gpt-seven.vercel.app/'
  },
]

export const certificates = [
  {
    title: 'MERN Full Stack Development With Project Virtual Internship',
    issuer: 'EduSkills Foundation',
    date: 'August 2026',
    url: 'https://certificate.eduskillsfoundation.org/verify/4b428e581f2fef9c82e1/4b428e581f2fef9c82e1'
  },
  {
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: 'April 2025',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs57/Course/NPTEL25CS57S114950163504431554.pdf'
  },
  {
    title: 'Gen AI Virtual Internship',
    issuer: 'EduSkills Foundation',
    date: 'March 2026',
    url: 'https://certificate.eduskillsfoundation.org/verify/4dce881935b5cfe7bc46/4dce881935b5cfe7bc46'
  }
]
