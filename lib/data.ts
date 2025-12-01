import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'saikrishnakapa@gmail.com',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Krishna, I am reaching out to you because...',

    oldPortfolio: 'https://www.saikrishnakapa.dev',
    upworkProfile: 'https://www.upwork.com/freelancers/~YOUR_UPWORK_ID',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/lucifer198' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/saikrishnakapa/' },
];

export const MY_STACK = {
    frontend: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Redux', icon: '/logo/redux.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
        { name: 'GSAP', icon: '/logo/gsap.png' },
        { name: 'Framer Motion', icon: '/logo/framer-motion.png' },
        { name: 'Sass', icon: '/logo/sass.png' },
        { name: 'Bootstrap', icon: '/logo/bootstrap.svg' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'NestJS', icon: '/logo/nest.svg' },
        { name: 'Express.js', icon: '/logo/express.png' },
    ],
    database: [
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        { name: 'MongoDB', icon: '/logo/mongodb.svg' },
        { name: 'Prisma', icon: '/logo/prisma.png' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'AWS', icon: '/logo/aws.png' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Scalable (RAG)',
        slug: 'Scalable-(RAG)',
        // liveUrl: 'https://electroev.co.uk/',
        year: 2024,
        description: `
        An end-to-end Retrieval-Augmented Generation (RAG) system designed to provide accurate, context-aware responses by combining document retrieval with large language model (LLM) reasoning. The system supports ingesting PDFs, embedding text data, and querying it through a conversational interface. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>📘 Document Ingestion: Parses and processes PDF and text files into structured chunks for embedding</li>
        <li>🧠 Semantic Search: Uses FAISS for fast vector-based document retrieval</li>
        <li>💬 Conversational QA: Integrates OpenAI’s GPT model via LangChain for context-aware answers</li>
        <li>🧩 Custom Prompt Templates: Dynamically builds prompts based on retrieved content</li>
        <li>🖥️ Interactive Interface: Streamlit UI for easy document upload and user queries</li>
        <li>⚙️ Persistence: Stores embeddings locally for reusability across sessions</li>
      </ul><br/>
      
      Technical Highlights:<br/>
      <ul>
        <li>Built a modular RAG pipeline integrating retrieval, embedding, and generation layers</li>
        <li>Implemented FAISS vector indexing for sub-second retrieval over large document sets</li>
        <li>Utilized SentenceTransformers (all-MiniLM-L6-v2) for high-quality, efficient text embeddings</li>
        <li>Designed custom prompt chaining with LangChain to ensure factual and concise responses</li>
        <li>Integrated Streamlit UI for real-time document uploads and chat interactions</li>
        <li>Added error handling and caching mechanisms for stable and efficient query responses</li>
      </ul>
    `,
        role: `
        Full-Stack AI Developer <br/>
      Owned the entire development lifecycle:
      <ul>
        <li>✅ Architecture Design: Structured the entire RAG pipeline (data ingestion → embeddings → retrieval → LLM response)</li>
        <li>🧠 Model Integration: Configured SentenceTransformer embeddings and OpenAI GPT integration</li>
        <li>📂 Backend Logic: Implemented FAISS index creation, document chunking, and search workflows</li>
        <li>🎨 Frontend/UI: Built Streamlit interface for user interaction and result visualization</li>
        <li>⚡ Optimization: Tuned embedding size and retrieval parameters for best latency-accuracy tradeoff</li>
        <li>🚀 Deployment: Containerized and deployed locally via Docker for quick experimentation</li>
      </ul>
    `,
        techStack: [
            'Python',
            'FastAPI',
            'FAISS',
            'Elasticsearch',
            'SentenceTransformers',
            'Torch',
            'Flower',
            'React',
            'Docker',
            'PyPDF2',
            'Uvicorn',
        ],

        /* ⭐ NEW IMAGE PATHS ADDED EXACTLY LIKE OTHER PROJECTS ⭐ */
        thumbnail: '/projects/thumbnail/Rag1.webp',
        longThumbnail: '/projects/long/Rag2.webp',
        images: ['/projects/images/Rag1.webp', '/projects/images/Rag2.webp'],
    },

    /* ===========================
       JOBQUEST — ONLY IMAGE PATHS UPDATED
       =========================== */
    {
        title: 'JobQuest – Job Portal',
        slug: 'JobQuest-Job-Portal',
        liveUrl: '',
        year: 2024,
        description: `
          A full-stack employment platform built to streamline job searching and job posting workflows. JobQuest enables candidates to explore roles, apply seamlessly, and track applications while allowing employers to create listings, review submissions, and manage hiring pipelines. Designed with a clean UI, secure backend services, and optimized search flow for fast, reliable performance.
          <br/><br/>
      
          Key Features:<br/>
          <ul>
            <li>🔍 Job Search & Filters: Users can browse and filter jobs with fast API-driven search responses.</li>
            <li>🧑‍💼 Recruiter Dashboard: Employers can create, update, and delete job postings and review candidate applications.</li>
            <li>📄 Application Tracking: Applicants can monitor the status of their job submissions in real time.</li>
            <li>🔐 Role-Based Access: Secure JWT-based authentication with candidate/recruiter permission separation.</li>
            <li>⚙️ RESTful Backend: Spring Boot APIs powering job management, user authentication, and application workflows.</li>
            <li>💻 Responsive Frontend: React UI styled with Tailwind CSS for a clean, modern, mobile-friendly experience.</li>
          </ul><br/>
      
          Technical Highlights:<br/>
          <ul>
            <li>Engineered REST APIs in Spring Boot, refining API design so average search latency stabilized around ~210 ms in tests.</li>
            <li>Integrated centralized JWT authentication and role-aware dashboards for secure and intuitive user flows.</li>
            <li>Used MongoDB for structured job and application data, ensuring fast access patterns with scalable document storage.</li>
            <li>Built responsive React pages using Tailwind CSS with reusable components and smooth form workflows.</li>
            <li>Containerized backend and orchestrated deployment via Docker and GitHub Actions, reducing manual deployment effort by ~70%.</li>
            <li>Improved end-to-end performance with optimized queries and clean API contracts between frontend and backend.</li>
          </ul>
        `,

        role: `
          Software Developer <br/>
          Owned core engineering responsibilities across backend, frontend, and deployment:
          <ul>
            <li>✅ Backend Engineering: Designed and implemented Spring Boot APIs for job listings, authentication, and application flows.</li>
            <li>🗄️ Database Modeling: Structured MongoDB collections for jobs, users, and applications with efficient query patterns.</li>
            <li>🎨 UI Development: Built React + Tailwind CSS components for job search, job posting, and application tracking dashboards.</li>
            <li>🔐 Security: Implemented JWT-based authentication and role-aware routing to differentiate recruiter and candidate capabilities.</li>
            <li>🔗 Integration: Connected React client with backend using Axios and modularized the API layer for maintainability.</li>
            <li>🚀 Deployment: Containerized the system with Docker and automated deploy steps using GitHub Actions.</li>
          </ul>
        `,

        techStack: [
            'Java',
            'Spring Boot',
            'React',
            'TailwindCSS',
            'Redux Toolkit',
            'Redux Persist',
            'Axios',
            'Spring Security',
            'Spring Data JPA',
            'MySQL',
            'Maven',
        ],

        // ⭐ FIXED — EXACT FILENAMES YOU UPLOADED ⭐

        thumbnail: '/projects/thumbnail/Jobquest1.webp',
        longThumbnail: '/projects/long/Jobquest2.webp',
        images: [
            '/projects/images/Jobquest1.webp',
            '/projects/images/Jobquest2.webp',
        ],
    },

    /* ===========================
       QUICKQUIZ — ONLY IMAGE PATHS UPDATED
       =========================== */
    {
        title: 'QuickQuiz – Quiz App',
        slug: 'quick-quiz',
        liveUrl: '',
        year: 2023,
        description: `
          QuickQuiz is a sleek and responsive quiz application built with Angular and TypeScript, offering a smooth and interactive user experience. It features multiple-choice quizzes, real-time scoring, timed questions, and a modern, gradient-themed UI designed for both desktop and mobile users. <br/><br/>
      
          Key Features:<br/>
          <ul>
            <li>📝 Multiple-Choice Questions: Users answer questions with instant feedback after each selection.</li>
            <li>⏱️ Countdown Timer: Each question has a timer to add challenge and urgency.</li>
            <li>📊 Real-time Scoring & Progress: Scores update instantly, with visible progress bars tracking quiz completion.</li>
            <li>📱 Responsive Design: Works seamlessly across devices — desktop, tablet, and mobile.</li>
            <li>🎨 Clean UI & Smooth Transitions: Gradient-themed cards and subtle animations make interaction pleasant.</li>
          </ul><br/>
      
          Technical Highlights:<br/>
          <ul>
            <li>Built using Angular + TypeScript, with styling via SCSS / TailwindCSS.</li>
            <li>Used RxJS for reactive state management and quiz flow control.</li>
            <li>Structured frontend code with clean component-based architecture and modular styling.</li>
            <li>Ensured responsiveness and accessibility across screen sizes for consistent user experience.</li>
          </ul>
        `,
        role: `
          Software Developer <br/>
          Developed the entire application end-to-end and handled_core frontend responsibilities:<br/>
          <ul>
            <li>✅ Designed and implemented quiz logic: question rendering, timer control, answer checking, and score calculation.</li>
            <li>🎨 Built UI components using Angular + SCSS / TailwindCSS for consistent styling and responsive layouts.</li>
            <li>🔄 Managed state and quiz flow using RxJS observables for clean reactive behavior and smooth user experience.</li>
            <li>📐 Ensured mobile-first design and responsiveness for cross-device support.</li>
            <li>🧪 Tested quiz flows thoroughly to handle edge cases (e.g. timeouts, navigation, user answer tracking).</li>
          </ul>
        `,
        techStack: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'TailwindCSS'],

        // ⭐ FIXED FILENAMES ⭐
        thumbnail: '/projects/thumbnail/Quickquiz1.webp',
        longThumbnail: '/projects/long/Quickquiz2.webp',
        images: [
            '/projects/images/Quickquiz1.webp',
            '/projects/images/Quickquiz2.webp',
        ],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Software Engineer Intern',
        company: 'FIFTY SHADES OF PURPLE (NON-PROFIT ORG)',
        duration: 'Jul 2025 - Current',
    },
    {
        title: 'Software Engineer',
        company: 'Hexaware Technologies',
        duration: 'Jan 2023 - Jul 2023',
    },
];
