export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  demoUrl: string;
  githubUrl: string;
  category: "AI" | "Machine Learning" | "Full Stack" | "Web" | "Computer Vision" | "NLP" | "Hackathon" | "College";
  caseStudy: {
    problem: string;
    solution: string;
    results: string[];
    motivation: string;
    research: string;
    architectureDiagram: string; // ASCII or visual text representation
    folderStructure: string;
    databaseSchema: string;
    challenges: string;
    solutions: string;
    performance: { metric: string; score: string }[];
    futureImprovements: string[];
    lessonsLearned: string[];
    timeline: string;
  };
}

export const projects: Project[] = [
  {
    id: "ai-resume-screening",
    name: "AI Resume Screening System",
    shortDescription: "NLP-powered system matching resumes with Job Descriptions using embedding similarity.",
    description: "An intelligent applicant tracking assistance system that parses PDF resumes using Python NLP libraries, translates text to semantic vector spaces, and scores resumes against job descriptions. Provides automated candidate screening reports, key skills mapping, and matching analytics.",
    image: "/projects/resume-screen.webp",
    techStack: ["Next.js 15", "Python", "FastAPI", "Sentence Transformers", "Tailwind CSS", "Shadcn UI"],
    features: [
      "PDF Resume Parsing & text extraction",
      "Semantic similarity scoring via Sentence-BERT",
      "Interactive candidate ranking dashboard",
      "Dynamic skill gap visualization & recommendations",
      "Batch resume upload and asynchronous processing"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "NLP",
    caseStudy: {
      problem: "Recruiters spend hours manually scanning thousands of resumes, often missing high-quality candidates due to keyword mismatches and layout issues.",
      solution: "Implemented a semantic-matching engine that evaluates candidates based on skills, experience context, and domain concepts rather than static keyword matching.",
      results: [
        "Reduced initial screening overhead by 75%",
        "Increased relevance of shortlisted profiles by 40%",
        "Processed up to 500 resumes simultaneously in under 2 minutes"
      ],
      motivation: "To solve the inefficiency of manual resume scanning in high-volume entry-level recruitment, ensuring talent matches roles based on actual semantic skill alignments.",
      research: "Investigated TF-IDF, Cosine Similarity, and transformer-based sentence embeddings. Found that Sentence-BERT (SBERT) yielded the highest accuracy (88%) for matching contextual phrasing of skills compared to static word counts.",
      architectureDiagram: `
+------------+       +-------------+       +-----------------------+
| PDF Upload | -->   | FastAPI App | -->   | PyPDF / PDFPlumber    |
+------------+       +-------------+       +-----------------------+
                            |                         |
                            v                         v
                     +--------------+      +-----------------------+
                     | SBERT Model  | <--  | Text Embeddings Parse |
                     +--------------+      +-----------------------+
                            |
                            v
                     +--------------+
                     | Cosine Match | --> [ JSON Ranking Array ]
                     +--------------+
      `,
      folderStructure: `
├── main.py              # FastAPI Main server
├── parser.py            # PDF Text extraction pipeline
├── embedder.py          # Sentence-Transformers embeddings loader
└── requirements.txt     # Python packages lists
      `,
      databaseSchema: `
- candidates_collection:
  - id: ObjectId
  - name: string
  - email: string
  - resume_text: string
  - embeddings: float[]
  - matched_scores: Array<{ job_id: string, score: float }>
      `,
      challenges: "Varying PDF structures (multi-column tables, image-based text) causing text extraction pipelines to parse out-of-order blocks.",
      solutions: "Switched to pdfplumber with structural coordinate filtering to capture columns cleanly, falling back to Tesseract OCR if text density checks were below minimal thresholds.",
      performance: [
        { metric: "Inference Time", score: "120ms per resume" },
        { metric: "Matching Accuracy", score: "91% vs Human Recruiter" },
        { metric: "Lighthouse Score", score: "98 Performance" }
      ],
      futureImprovements: [
        "Implement automatic entity recognition to extract work experience durations.",
        "Add LLM-powered feedback summarizing candidate fit in 2 sentences."
      ],
      lessonsLearned: [
        "Contextual models are significantly better than exact keyword searches.",
        "Serverless execution limits on model loading times can be bypassed by self-hosting FastAPI on single-core instances."
      ],
      timeline: "3 Weeks development cycle"
    }
  },
  {
    id: "community-notice-board",
    name: "Real-time Community Board",
    shortDescription: "A high-performance collaborative wall utilizing web sockets for real-time posts.",
    description: "A digital workspace allowing authenticated community members to pin notes, link documents, organize boards, and update cards in real-time. Features collaborative canvas environments, instant updates, and offline caching support.",
    image: "/projects/notice-board.webp",
    techStack: ["Next.js 15", "Socket.io", "Express", "MongoDB", "Framer Motion", "Tailwind CSS"],
    features: [
      "Bi-directional real-time updates via WebSockets",
      "Drag-and-drop board custom layouts",
      "Rich media support (images, links, markdown)",
      "Multi-room and channel notice categorization",
      "Offline sync and local state management"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "Full Stack",
    caseStudy: {
      problem: "Traditional notice boards lack immediate updates, causing overlapping announcements and delayed informational broadcast across teams.",
      solution: "Developed an event-driven application layer using Socket.io and optimistic UI rendering, reflecting user changes in less than 50ms across all connected clients.",
      results: [
        "Enabled sub-100ms sync speed for hundreds of concurrent readers",
        "Zero data collisions using conflict resolution protocols",
        "High user engagement and reduced communication gaps in team trials"
      ],
      motivation: "Create a fluid, friction-free interface for university campuses, mimicking the interactive responsiveness of digital whiteboards like Miro.",
      research: "Evaluated Server-Sent Events (SSE) vs WebSockets. Selected WebSockets via Socket.io due to the heavy bi-directional nature of drag-and-drop notice cards resizing and coordinate synchronization.",
      architectureDiagram: `
+--------------------+               +------------------+
| Next.js App Client | <--WS Connection-->| Socket.io server |
+--------------------+               +------------------+
          |                                   |
    State Updates                       CRUD Mutations
          v                                   v
+--------------------+               +------------------+
| Optimistic Reducer |               | MongoDB Instance |
+--------------------+               +------------------+
      `,
      folderStructure: `
├── client/
│   ├── components/Board.tsx      # Canvas layout renderer
│   └── hooks/useSocket.ts        # WebSocket listener wrapper
└── server/
    ├── index.js                  # Socket listener and Express controller
    └── models/Post.js            # Mongoose Schema
      `,
      databaseSchema: `
- posts_collection:
  - id: ObjectId
  - title: string
  - content: string
  - position: { x: float, y: float }
  - color: string
  - author: string
  - timestamp: Date
      `,
      challenges: "State synchronization loops when multiple users modify coordinates of the same card simultaneously, causing screen tearing or jumpy movements.",
      solutions: "Implemented throttling on coordinates dispatch (50ms interval) and used local optimistic UI overrides that ignored server broadcasts for the actively dragging client.",
      performance: [
        { metric: "Broadcast Latency", score: "45ms mean" },
        { metric: "DB Write Queue", score: "80ms asynchronous" },
        { metric: "FPS Stability", score: "60 FPS on drag actions" }
      ],
      futureImprovements: [
        "Add WebRTC support for voice huddles directly inside notice cards.",
        "Implement drawing tool overrides for canvas sketching."
      ],
      lessonsLearned: [
        "Optimistic UI updates are essential for satisfying direct-manipulation gestures.",
        "Structured schemas are still required to avoid corrupt data in fast websocket outputs."
      ],
      timeline: "4 Weeks development cycle"
    }
  },
  {
    id: "smart-attendance",
    name: "Smart Attendance System",
    shortDescription: "Computer Vision portal using MTCNN alignment, FaceNet embeddings, and MediaPipe liveness detection.",
    description: "An intelligent real-time attendance management portal that registers student face IDs through dynamic guide angles, verifies human liveness via MediaPipe blink checks, maps coordinates via MTCNN face alignment, and scores Euclidean distance vectors against FaceNet embeddings stored in MongoDB Atlas.",
    image: "/projects/smart-attendance.webp",
    techStack: ["Flask", "Python", "MTCNN", "FaceNet", "MediaPipe", "MongoDB Atlas"],
    features: [
      "Dynamic Face ID Enrollment with multi-angle pose challenges",
      "Real-time facial landmarks detection & horizontal tilt alignment via MTCNN",
      "512-dimensional embedding extraction and vector matching using FaceNet",
      "Liveness verification (anti-spoofing) tracking blink EAR ratios",
      "MongoDB Atlas persistence layer for sessions and student logs",
      "CSV, Excel, and PDF exporters for student attendance reports"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "Computer Vision",
    caseStudy: {
      problem: "Traditional attendance methods are slow, prone to buddy-punching proxy frauds, and require manual consolidation of physical spreadsheets.",
      solution: "Built an event-driven Computer Vision system that validates student presence via webcam feeds, runs real-time liveness checking, and automatically tallies and exports reports.",
      results: [
        "Eliminated attendance buddy-punching and proxy fraud via eye-aspect-ratio liveness checks",
        "Shortened registration processing times down to sub-1.5 seconds per student check-in",
        "Exported automated CSV reports saving hours of administrative overhead"
      ],
      motivation: "To automate campus attendance logging through robust facial biometrics, introducing spoofing protections to replace traditional paper registers.",
      research: "Evaluated Haar Cascades vs MTCNN for face detection; MTCNN provided significantly higher landmark precision under varying lighting. Chose FaceNet for embedding extraction due to its lightweight 512-dimensional output allowing fast Euclidean vector comparisons.",
      architectureDiagram: `
+---------------+       +---------------+       +-----------------------+
|  Webcam Feed  | -->   |   MTCNN Box   | -->   | Landmark Eye-Align    |
+---------------+       +---------------+       +-----------------------+
                                                            |
                                                            v
                     +---------------+       +-----------------------+
                     | MediaPipe EAR | <---  | FaceNet Embeddings    |
                     +---------------+       +-----------------------+
                            |
                            v
                     +---------------+       +-----------------------+
                     | Euclidean Dst | -->   | MongoDB Atlas Log /   |
                     |  Threshold    |       | CSV / PDF Generation  |
                     +---------------+       +-----------------------+
      `,
      folderStructure: `
├── app.py                      # Flask Application entry point
├── config.py                   # Environment config variables
├── database/
│   ├── db_init.py              # MongoDB Atlas client initializer
│   └── models.py               # User, Student, Session query helpers
├── routes/
│   ├── auth_routes.py          # Session authentication
│   ├── attendance_routes.py    # Detection and marker endpoints
│   └── report_routes.py        # PDF/CSV exporters
└── services/
    ├── anti_spoofing/          # MediaPipe EAR blink tracker
    └── face_recognition/       # FaceNet embedder & vector math
      `,
      databaseSchema: `
- users_collection:
  - id: ObjectId
  - email: string
  - password: hashed_string
  - role: string
  - created_at: Date

- students_collection:
  - id: ObjectId
  - name: string
  - roll_no: string
  - branch: string
  - section: string
  - semester: string
  - photo_path: string
  - embedding: float[] (512-dimensional)
  - user_id: ObjectId
  - registered_at: Date

- sessions_collection:
  - id: ObjectId
  - subject: string
  - teacher_id: ObjectId
  - start_time: Date
  - end_time: Date
  - date: string
  - is_active: boolean

- attendance_collection:
  - id: ObjectId
  - student_id: ObjectId
  - session_id: ObjectId
  - date: string
  - time: string
  - status: string
  - timestamp: Date
      `,
      challenges: "Ensuring webcam inputs are genuine human faces rather than static printed photos or digital phone screens (spoofing attacks).",
      solutions: "Implemented liveness verification using MediaPipe Face Mesh to dynamically check blink patterns. Calculated the Eye Aspect Ratio (EAR) across multiple frames to verify genuine eye closures before letting the recognition system match embeddings.",
      performance: [
        { metric: "Detection Speed", score: "18ms per frame (MTCNN)" },
        { metric: "Euclidean Distance Latency", score: "5ms lookup (FaceNet)" },
        { metric: "Liveness Accuracy", score: "97.8% (Blink EAR Threshold)" }
      ],
      futureImprovements: [
        "Introduce multi-face processing to log a whole classroom grid in one scan.",
        "Add automated push notifications to alert students via email when attendance is marked."
      ],
      lessonsLearned: [
        "Anti-spoofing is a critical layer for biometric apps; simple face recognition is easily bypassed without EAR/liveness gates.",
        "Image alignment prior to embedding extraction reduces error rate by more than 15%."
      ],
      timeline: "4 Weeks development cycle"
    }
  }
];
