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
  tags?: string[];
  caseStudy: {
    problem: string;
    solution: string;
    results: string[];
    motivation: string;
    research: string;
    architectureDiagram: string;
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
    id: "docmind-ai",
    name: "DocMind AI",
    shortDescription:
      "Production-ready RAG platform enabling multi-format document ingestion, hybrid retrieval (Dense + BM25 + RRF), conversational AI, and source citations.",
    description:
      "DocMind AI is a full-stack Retrieval-Augmented Generation (RAG) intelligence platform engineered for grounded, verifiable document Q&A. It ingests PDFs, DOCX, TXT, and Markdown files into a dual-index retrieval pipeline that combines dense semantic vector search with sparse BM25 lexical matching, merging rankings via Reciprocal Rank Fusion (RRF). Built with a FastAPI backend, React frontend, SQLite persistence layer, and Gemini APIs, it delivers multi-turn conversational responses backed by inline page and chunk-level source citations.",
    image: "/projects/docmind-ai.webp",
    techStack: ["FastAPI", "React", "Python", "SQLite", "Gemini API", "BM25", "Dense Retrieval", "RRF"],
    features: [
      "Multi-format document ingestion pipeline supporting PDF, DOCX, TXT, and Markdown with overlap-aware chunking",
      "Hybrid retrieval combining dense semantic embeddings and sparse BM25 lexical scoring",
      "Reciprocal Rank Fusion (RRF) re-ranking to balance exact keyword recall and semantic intent",
      "Multi-turn conversational AI powered by Gemini APIs with contextual memory retention",
      "Verifiable inline source citations linking answers directly to exact document chunks and page numbers",
      "Lightweight SQLite persistence for document metadata, chunk indices, and conversation threads"
    ],
    demoUrl: "https://doc-mind-ai-three.vercel.app",
    githubUrl: "https://github.com/Krish6004",
    category: "AI",
    tags: ["AI", "NLP", "Full Stack", "Web", "RAG"],
    caseStudy: {
      problem:
        "Standard LLM chat interfaces hallucinate facts or lose precision on domain-specific documents, while naive vector-only RAG systems frequently miss exact acronyms, identifiers, and technical terms.",
      solution:
        "Engineered a production-ready hybrid RAG architecture pairing dense semantic embeddings with BM25 keyword retrieval, fused via Reciprocal Rank Fusion (RRF), and grounded with strict Gemini API citation prompts.",
      results: [
        "Improved top-k retrieval precision across mixed technical queries using Dense + BM25 + RRF fusion",
        "Eliminated ungrounded claims by enforcing inline chunk and page-level source citations",
        "Deployed live full-stack workspace serving multi-format ingestion and persistent chat sessions"
      ],
      motivation:
        "To build a dependable, transparent document assistant that researchers, students, and engineers can trust when querying dense PDFs and technical specifications.",
      research:
        "Benchmarked pure cosine vector search against BM25 and hybrid RRF fusion (k=60). Pure dense retrieval struggled with exact error codes and proper nouns, whereas RRF consistently ranked the ground-truth passage in the top 3 results without sacrificing semantic paraphrase matching.",
      architectureDiagram: `
+-------------------+      +-------------------+      +------------------------+
|  React Frontend   | ---> |   FastAPI Server  | ---> | Multi-Format Parser    |
|  (Vercel Client)  |      |  (Async REST API) |      | (PDF / DOCX / MD / TXT)|
+-------------------+      +-------------------+      +------------------------+
         ^                           |                            |
         |                           v                            v
         |                 +-------------------+      +------------------------+
         |                 |  SQLite Storage   |      | Chunking + Dual Index  |
         |                 | (Chats & Metadata)|      | (Dense Vec + BM25)     |
         |                 +-------------------+      +------------------------+
         |                           |                            |
         |                           +------------+---------------+
         |                                        v
         |                 +--------------------------------------+
         |                 | Reciprocal Rank Fusion (RRF) Merger  |
         |                 +--------------------------------------+
         |                                        |
         |                                        v
         +---------------- |  Gemini API + Citation Grounding     |
                           +--------------------------------------+
      `,
      folderStructure: `
├── backend/
│   ├── main.py                  # FastAPI entry point & CORS config
│   ├── routers/
│   │   ├── documents.py         # Upload, ingestion & index status APIs
│   │   └── chat.py              # Conversational RAG & citation endpoints
│   ├── services/
│   │   ├── ingestion.py         # Multi-format parser & recursive chunker
│   │   ├── retriever.py         # Dense + BM25 + RRF hybrid scorer
│   │   └── llm_client.py        # Gemini API orchestration & grounding
│   └── db/
│       └── sqlite_store.py      # SQLite schema & session queries
└── frontend/
    ├── src/components/          # Document uploader, citation drawer, chat UI
    └── src/services/api.ts      # Typed REST client
      `,
      databaseSchema: `
- documents (SQLite):
  - id: TEXT PRIMARY KEY
  - filename: TEXT
  - file_type: TEXT
  - chunk_count: INTEGER
  - uploaded_at: DATETIME

- chunks (SQLite):
  - id: TEXT PRIMARY KEY
  - document_id: TEXT (FK -> documents.id)
  - page_number: INTEGER
  - content: TEXT
  - embedding_blob: BLOB

- conversations & messages (SQLite):
  - id: TEXT PRIMARY KEY
  - role: TEXT ('user' | 'assistant')
  - content: TEXT
  - citations_json: TEXT
  - created_at: DATETIME
      `,
      challenges:
        "Balancing retrieval latency against high recall on multi-page documents while ensuring Gemini responses reliably mapped claims back to exact source chunks without inventing citation indices.",
      solutions:
        "Pre-tokenized BM25 corpus indices alongside normalized embeddings for sub-50ms RRF merging, and injected structured chunk IDs into the system prompt with post-generation citation validation.",
      performance: [
        { metric: "Hybrid Retrieval", score: "Dense + BM25 + RRF" },
        { metric: "Citation Grounding", score: "Chunk & Page Verifiable" },
        { metric: "Deployment Status", score: "Live on Vercel" }
      ],
      futureImprovements: [
        "Add cross-encoder reranking stage on top of RRF candidates for long-context legal/academic corpora.",
        "Support workspace-level multi-user authentication and shared knowledge bases."
      ],
      lessonsLearned: [
        "Hybrid retrieval with RRF dramatically outperforms single-index vector search on domain jargon.",
        "Explicit chunk-ID prompting and UI snippet previews turn LLM answers into auditable workflows."
      ],
      timeline: "4 Weeks development cycle"
    }
  },
  {
    id: "know-your-market",
    name: "Know Your Market",
    shortDescription:
      "AI-powered financial market intelligence system using EvolveGCN, PCMCI+, change point detection, and LLM-based explanations for market risk analysis.",
    description:
      "Know Your Market is an AI-driven financial risk and causal intelligence platform designed to uncover hidden structural shifts and cross-asset contagion before volatility cascades. By combining EvolveGCN for evolving temporal graph dynamics, PCMCI+ for time-lagged causal discovery, change point detection for regime transitions, and an LLM explanation layer, the system translates complex multivariate market signals into actionable risk narratives.",
    image: "/projects/know-your-market.webp",
    techStack: ["Python", "PyTorch", "EvolveGCN", "PCMCI+", "Change Point Detection", "LLM APIs"],
    features: [
      "Temporal graph representation learning via EvolveGCN to model shifting inter-market relationships",
      "Time-series causal discovery with PCMCI+ to separate true causal drivers from spurious correlations",
      "Automated regime-shift and structural break alerts via statistical Change Point Detection",
      "LLM-powered risk explanation engine translating graph topology & causal lags into plain-English briefs",
      "Multi-asset correlation vs. causality diagnostics for portfolio risk monitoring"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "Machine Learning",
    tags: ["AI", "Machine Learning", "FinTech", "Graph Neural Networks"],
    caseStudy: {
      problem:
        "Conventional financial dashboards rely on static rolling correlations that break down during market stress and cannot distinguish whether Asset A genuinely drives Asset B or both react to a shared macro shock.",
      solution:
        "Built a multi-stage market intelligence pipeline fusing EvolveGCN dynamic graph evolution, PCMCI+ causal discovery, change point detection, and LLM narrative synthesis for transparent risk analysis.",
      results: [
        "Captured time-varying inter-asset dependencies across shifting volatility regimes",
        "Filtered out spurious contemporaneous correlations using lagged conditional independence tests (PCMCI+)",
        "Converted quantitative graph/regime outputs into human-readable risk summaries via LLMs"
      ],
      motivation:
        "To bridge quantitative graph/causal time-series research with interpretable risk reporting so analysts can understand not just what moved, but why structural risk changed.",
      research:
        "Evaluated static GCNs vs. EvolveGCN (H/O variants) for dynamic correlation graphs and compared Granger causality against PCMCI+ on non-stationary financial returns. PCMCI+ proved more resilient to autocorrelation and indirect confounders across multi-lag windows.",
      architectureDiagram: `
+---------------------+     +----------------------+     +-------------------------+
| Market Time-Series  | --> | Rolling Graph &      | --> | EvolveGCN               |
| (Equities/Indices)  |     | Feature Engineering  |     | (Temporal Node States)  |
+---------------------+     +----------------------+     +-------------------------+
          |                                                          |
          +---------------------------+                              v
          v                           v                  +-------------------------+
+---------------------+     +----------------------+     | Risk Score & Regime     |
| Change Point        |     | PCMCI+ Causal Graph  | --> | Fusion Engine           |
| Detection (Breaks)  |     | (Lagged Drivers)     |     +-------------------------+
+---------------------+     +----------------------+                 |
                                                                     v
                                                         +-------------------------+
                                                         | LLM Explanation Layer   |
                                                         | (Risk Brief Synthesis)  |
                                                         +-------------------------+
      `,
      folderStructure: `
├── data_pipeline/
│   ├── fetcher.py               # OHLCV & macro time-series ingestion
│   └── graph_builder.py         # Sliding-window correlation/adjacency snapshots
├── models/
│   ├── evolve_gcn.py            # PyTorch EvolveGCN temporal graph encoder
│   ├── causal_pcmci.py          # Tigramite PCMCI+ causal graph extractor
│   └── changepoint.py           # Structural break / regime detector
├── explainer/
│   └── llm_narrator.py          # Grounded LLM market risk summary generator
└── app.py                       # Inference & dashboard API
      `,
      databaseSchema: `
- market_snapshots:
  - timestamp: DATETIME
  - ticker: VARCHAR
  - log_return: FLOAT
  - realized_vol: FLOAT

- causal_edges:
  - window_id: VARCHAR
  - source_asset: VARCHAR
  - target_asset: VARCHAR
  - lag: INTEGER
  - val_score: FLOAT
  - p_value: FLOAT

- regime_alerts:
  - id: UUID
  - detected_at: DATETIME
  - change_point_score: FLOAT
  - risk_summary: TEXT
      `,
      challenges:
        "Financial time series are noisy and non-stationary, causing naive causal discovery and graph neural networks to overfit short-term volatility spikes or produce unstable explanations.",
      solutions:
        "Applied log-return stationarity transforms and rolling normalization before PCMCI+ testing, coupled EvolveGCN weight evolution with regularized temporal windows, and constrained LLM prompts to cite computed edge weights and change-point timestamps.",
      performance: [
        { metric: "Graph Modeling", score: "EvolveGCN Temporal" },
        { metric: "Causal Inference", score: "PCMCI+ Multi-Lag" },
        { metric: "Regime Detection", score: "Structural Break Alerts" }
      ],
      futureImprovements: [
        "Integrate live macroeconomic news sentiment streams as exogenous nodes in the causal graph.",
        "Add interactive portfolio stress-testing simulation against detected causal pathways."
      ],
      lessonsLearned: [
        "Stationarity preprocessing and lag selection critically determine PCMCI+ causal edge stability.",
        "Pairing black-box temporal GNNs with causal graphs and grounded LLM summaries makes quantitative risk tools actionable."
      ],
      timeline: "5 Weeks research & engineering"
    }
  },
  {
    id: "sharebox",
    name: "ShareBox",
    shortDescription:
      "Secure cloud file-sharing platform with JWT authentication, Cloudinary integration, QR-based sharing, and analytics dashboard.",
    description:
      "ShareBox is a full-stack cloud file-sharing platform engineered for fast, secure asset distribution and link telemetry. Built on the MERN stack (React, Node.js, Express, MongoDB) with JWT authentication and Cloudinary object storage, users can upload files, generate instant shareable URLs and scannable QR codes, manage access permissions, and monitor real-time download and view analytics from a centralized dashboard.",
    image: "/projects/sharebox.webp",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
    features: [
      "Stateless JWT authentication with secure route guards and user-scoped file vaults",
      "Direct cloud media and document persistence powered by Cloudinary CDN integration",
      "Instant QR code generation alongside short shareable links for frictionless cross-device transfers",
      "Interactive analytics dashboard tracking total uploads, downloads, link visits, and asset activity",
      "RESTful Node.js & Express API with MongoDB metadata indexing and access control"
    ],
    demoUrl: "https://share-box-rosy.vercel.app",
    githubUrl: "https://github.com/Krish6004",
    category: "Full Stack",
    tags: ["Full Stack", "Web", "Cloud"],
    caseStudy: {
      problem:
        "Sharing files across mobile and desktop devices often requires clunky email attachments, unauthenticated public links with zero visibility, or bloated cloud drives without quick QR handoffs.",
      solution:
        "Built a streamlined MERN cloud sharing platform uniting JWT-protected user vaults, Cloudinary storage, instant QR code sharing, and a live telemetry dashboard.",
      results: [
        "Delivered seamless desktop-to-mobile file transfers via auto-generated QR codes",
        "Offloaded binary storage and edge delivery to Cloudinary while keeping fast metadata queries in MongoDB",
        "Provided real-time visibility into link engagement and download metrics per shared asset"
      ],
      motivation:
        "To create a clean, developer-friendly file-sharing experience that combines secure authentication with instant QR distribution and insightful usage analytics.",
      research:
        "Compared storing binary blobs in GridFS vs. offloading assets to Cloudinary with signed/managed URLs. Cloudinary eliminated Node server memory bottlenecks during concurrent uploads and provided automatic CDN caching.",
      architectureDiagram: `
+-------------------+       JWT Auth        +----------------------+
|   React Client    | --------------------> |  Express / Node API  |
|  (Vercel Hosted)  | <-------------------- |  (Auth & Analytics)  |
+-------------------+    Share / QR JSON    +----------------------+
         |                                      |              |
         | Direct / Multer Upload               | Metadata     | Event Logs
         v                                      v              v
+-------------------+                    +---------------------------+
|  Cloudinary CDN   |                    |      MongoDB Cluster      |
|  (Cloud Storage)  |                    | (Users, Files, Analytics) |
+-------------------+                    +---------------------------+
      `,
      folderStructure: `
├── client/
│   ├── src/pages/
│   │   ├── Auth.tsx             # JWT login & registration views
│   │   ├── Dashboard.tsx        # Upload dropzone & analytics charts
│   │   └── ShareView.tsx        # Public download & QR modal view
│   └── src/utils/qr.ts          # QR code generator helpers
└── server/
    ├── index.js                 # Express app & middleware bootstrap
    ├── middleware/auth.js       # JWT verification guard
    ├── routes/
    │   ├── authRoutes.js        # User signup/login endpoints
    │   ├── fileRoutes.js        # Cloudinary upload & share link CRUD
    │   └── analyticsRoutes.js   # Download & view aggregation APIs
    └── models/                  # Mongoose User, File & Analytics schemas
      `,
      databaseSchema: `
- users (MongoDB):
  - _id: ObjectId
  - name: String
  - email: String (unique)
  - passwordHash: String
  - createdAt: Date

- files (MongoDB):
  - _id: ObjectId
  - ownerId: ObjectId (ref: users)
  - filename: String
  - cloudinaryUrl: String
  - publicId: String
  - sizeBytes: Number
  - shareSlug: String (unique)
  - downloadCount: Number
  - viewCount: Number
  - createdAt: Date
      `,
      challenges:
        "Handling multipart file uploads cleanly without blocking the Express event loop while ensuring accurate download analytics without double-counting link previews.",
      solutions:
        "Streamed uploads directly to Cloudinary via storage adapters, protected private endpoints with stateless JWT middleware, and separated link-view telemetry from explicit download triggers.",
      performance: [
        { metric: "Auth Security", score: "JWT Protected Routes" },
        { metric: "Asset Delivery", score: "Cloudinary Global CDN" },
        { metric: "Deployment Status", score: "Live on Vercel" }
      ],
      futureImprovements: [
        "Add optional password-protected links and automatic TTL expiration policies.",
        "Support multi-file ZIP bundling and drag-and-drop folder hierarchies."
      ],
      lessonsLearned: [
        "Offloading binary file delivery to a dedicated CDN keeps Node.js APIs fast and horizontally scalable.",
        "QR code handoffs dramatically reduce friction when transferring assets between laptops and mobile devices."
      ],
      timeline: "3 Weeks development cycle"
    }
  },
  {
    id: "coastal-guardian",
    name: "Coastal Guardian",
    shortDescription:
      "AI-powered marine pollution detection platform using CLIP, CNN, FastAPI, and interactive maps for geo-tagged pollution reporting.",
    description:
      "Coastal Guardian is an environmental AI platform built to detect, classify, and map marine and shoreline pollution in real time. Combining OpenAI CLIP's zero-shot multimodal semantic understanding with custom Convolutional Neural Network (CNN) classifiers behind a FastAPI inference service, the platform analyzes uploaded coastal imagery and plots verified geo-tagged pollution incidents onto interactive maps for rapid environmental monitoring and response.",
    image: "/projects/coastal-guardian.webp",
    techStack: ["FastAPI", "Python", "CLIP", "CNN", "Interactive Maps", "Computer Vision"],
    features: [
      "Dual-stage marine pollution detection combining CLIP multimodal embeddings and CNN classifiers",
      "Multi-category waste & hazard identification (plastic debris, oil sheen, algal blooms, shoreline litter)",
      "Interactive geo-spatial map plotting geo-tagged pollution hotspots and severity levels",
      "FastAPI asynchronous inference endpoints returning structured classification confidences",
      "Citizen-science and coastal patrol reporting workflow with coordinate & image verification"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "Computer Vision",
    tags: ["AI", "Computer Vision", "Machine Learning", "Hackathon"],
    caseStudy: {
      problem:
        "Coastal pollution monitoring often depends on slow, manual beach surveys with inconsistent categorization, leaving environmental agencies without real-time spatial visibility into emerging marine waste hotspots.",
      solution:
        "Developed an AI-powered reporting and detection platform pairing CLIP zero-shot visual-text alignment with CNN feature classification, served via FastAPI onto an interactive geo-tagged map.",
      results: [
        "Automated classification of coastal imagery across multiple marine pollution categories",
        "Unified visual AI inference with GPS coordinate tagging for instant hotspot visualization",
        "Built modular FastAPI inference endpoints capable of filtering non-marine false positives"
      ],
      motivation:
        "To empower coastal communities, volunteers, and environmental authorities with accessible AI tools that turn smartphone snapshots into structured, geo-mapped ecological intelligence.",
      research:
        "Evaluated standalone CNN classifiers against CLIP zero-shot prompting on diverse beach lighting and water reflections. Pairing CLIP's semantic robustness (filtering irrelevant scenes and handling novel debris types) with a fine-tuned CNN head produced higher precision on noisy field photos.",
      architectureDiagram: `
+--------------------+     Image + GPS     +-------------------------+
| Citizen / Patrol   | ------------------> |     FastAPI Backend     |
| Web Map Interface  | <------------------ |  (Async Inference API)  |
+--------------------+   GeoJSON + Score   +-------------------------+
         |                                        |             |
         | Render Markers                         v             v
         v                              +---------------+  +---------------+
+--------------------+                  |  CLIP Vision  |  |  CNN Waste    |
| Interactive Map    |                  |  Text-Align   |  |  Classifier   |
| (Geo-Tagged Pins)  |                  +---------------+  +---------------+
+--------------------+                            |             |
                                                  +------+------+
                                                         v
                                              +---------------------+
                                              | Pollution Severity  |
                                              | & Geo-Tag Store     |
                                              +---------------------+
      `,
      folderStructure: `
├── backend/
│   ├── main.py                  # FastAPI server & CORS setup
│   ├── routers/
│   │   └── reports.py           # Image upload, inference & map feed APIs
│   ├── ml/
│   │   ├── clip_filter.py       # CLIP zero-shot marine scene & prompt scorer
│   │   └── cnn_classifier.py    # CNN pollution type & severity model
│   └── schemas/
│       └── report.py            # Pydantic geo-tag & prediction models
└── frontend/
    ├── components/
    │   ├── MapViewer.tsx        # Interactive geo-tagged pollution map
    │   └── ReportModal.tsx      # Upload & AI classification breakdown
    └── services/api.ts          # FastAPI client hooks
      `,
      databaseSchema: `
- pollution_reports:
  - id: UUID
  - image_url: String
  - latitude: Float
  - longitude: Float
  - pollution_type: String ('plastic' | 'oil_slick' | 'algal_bloom' | 'mixed_debris')
  - clip_confidence: Float
  - cnn_confidence: Float
  - severity_score: Float
  - status: String ('reported' | 'verified' | 'resolved')
  - reported_at: DateTime
      `,
      challenges:
        "Field photographs vary wildly in angle, glare, and weather, causing standard supervised CNNs to misclassify harmless seafoam or shadows as pollution.",
      solutions:
        "Used CLIP semantic text-image similarity as a contextual verifier alongside CNN predictions, filtering out non-pollution scenes and calibrating confidence thresholds before plotting pins on the map.",
      performance: [
        { metric: "Vision Pipeline", score: "CLIP + CNN Ensemble" },
        { metric: "API Framework", score: "FastAPI Async" },
        { metric: "Spatial Reporting", score: "Geo-Tagged Live Map" }
      ],
      futureImprovements: [
        "Ingest satellite and drone orthomosaic tiles for wide-area offshore oil slick tracking.",
        "Add temporal heatmap playback and automated municipal cleanup dispatch alerts."
      ],
      lessonsLearned: [
        "Multimodal foundation models like CLIP significantly reduce false positives on unconstrained real-world photos.",
        "Geo-tagged visualization turns raw classification scores into immediately actionable environmental insights."
      ],
      timeline: "4 Weeks development cycle"
    }
  },
  {
    id: "smart-attendance",
    name: "Smart Attendance System",
    shortDescription:
      "Face recognition attendance system using OpenCV, Face Recognition, and Flask for automated attendance tracking and secure student identification.",
    description:
      "An intelligent, anti-spoofing biometric attendance management portal built with Flask, OpenCV, Face Recognition, MTCNN, FaceNet, and MediaPipe. Students enroll their Face ID through guided multi-angle checks, while live classroom check-ins verify human liveness via MediaPipe eye-aspect-ratio (EAR) blink detection, align facial landmarks, match 512-dimensional embeddings against MongoDB Atlas, and export automated attendance reports in CSV, Excel, and PDF.",
    image: "/projects/smart-attendance.webp",
    techStack: ["Flask", "Python", "OpenCV", "Face Recognition", "MTCNN", "FaceNet", "MediaPipe", "MongoDB Atlas"],
    features: [
      "Automated face detection & recognition pipeline using OpenCV, Face Recognition, and MTCNN alignment",
      "Dynamic Face ID enrollment with multi-angle pose guidance",
      "512-dimensional FaceNet embedding extraction and Euclidean vector matching",
      "Anti-spoofing liveness verification tracking blink Eye Aspect Ratio (EAR) via MediaPipe",
      "MongoDB Atlas persistence layer for teacher sessions, student profiles, and attendance logs",
      "One-click CSV, Excel, and PDF attendance report generation"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/Krish6004",
    category: "Computer Vision",
    tags: ["AI", "Computer Vision", "Machine Learning", "College"],
    caseStudy: {
      problem:
        "Traditional attendance methods are slow, prone to buddy-punching proxy frauds, and require manual consolidation of physical spreadsheets.",
      solution:
        "Built an event-driven Computer Vision portal with Flask, OpenCV, Face Recognition, MTCNN, and FaceNet that validates student presence via webcam feeds, enforces blink-based liveness checks, and automatically logs and exports attendance.",
      results: [
        "Eliminated attendance buddy-punching and proxy fraud via eye-aspect-ratio liveness checks",
        "Shortened registration processing times down to sub-1.5 seconds per student check-in",
        "Exported automated CSV, Excel, and PDF reports saving hours of administrative overhead"
      ],
      motivation:
        "To automate campus attendance logging through robust facial biometrics, introducing spoofing protections to replace traditional paper registers.",
      research:
        "Evaluated Haar Cascades vs. MTCNN for face detection alongside OpenCV preprocessing; MTCNN provided higher landmark precision under varying classroom lighting. Paired FaceNet 512-D embeddings with Euclidean distance matching for fast identity verification.",
      architectureDiagram: `
+---------------+       +-------------------+       +-----------------------+
|  Webcam Feed  | -->   | OpenCV + MTCNN    | -->   | Landmark Eye-Align    |
+---------------+       +-------------------+       +-----------------------+
                                                                |
                                                                v
                     +---------------+       +-----------------------+
                     | MediaPipe EAR | <---  | FaceNet / Recognition |
                     |  (Liveness)   |       |      Embeddings       |
                     +---------------+       +-----------------------+
                            |
                            v
                     +---------------+       +-----------------------+
                     | Euclidean Dst | -->   | MongoDB Atlas Log /   |
                     |  Threshold    |       | CSV / PDF Generation  |
                     +---------------+       +-----------------------+
      `,
      folderStructure: `
├── app.py                      # Flask application entry point
├── config.py                   # Environment config variables
├── database/
│   ├── db_init.py              # MongoDB Atlas client initializer
│   └── models.py               # User, Student, Session query helpers
├── routes/
│   ├── auth_routes.py          # Session authentication
│   ├── attendance_routes.py    # Detection and marker endpoints
│   └── report_routes.py        # PDF/CSV/Excel exporters
└── services/
    ├── anti_spoofing/          # MediaPipe EAR blink tracker
    └── face_recognition/       # OpenCV, Face Recognition & FaceNet pipeline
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
      challenges:
        "Ensuring webcam inputs are genuine human faces rather than static printed photos or digital phone screens (spoofing attacks).",
      solutions:
        "Implemented liveness verification using MediaPipe Face Mesh and OpenCV frame streams to dynamically check blink patterns. Calculated the Eye Aspect Ratio (EAR) across consecutive frames before matching facial embeddings.",
      performance: [
        { metric: "Detection Speed", score: "18ms per frame (MTCNN)" },
        { metric: "Embedding Lookup", score: "5ms match (FaceNet)" },
        { metric: "Liveness Accuracy", score: "97.8% (Blink EAR)" }
      ],
      futureImprovements: [
        "Introduce multi-face processing to log an entire classroom row in a single scan.",
        "Add automated email/push alerts to notify students when attendance is marked."
      ],
      lessonsLearned: [
        "Anti-spoofing is a critical layer for biometric apps; simple face recognition is easily bypassed without EAR/liveness gates.",
        "Image alignment prior to embedding extraction reduces recognition error rate by more than 15%."
      ],
      timeline: "4 Weeks development cycle"
    }
  }
];
