export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown styled text body
  category: "AI" | "Machine Learning" | "Python" | "Career" | "Projects" | "Learning";
  tags: string[];
  date: string;
  readTime: string;
  tableOfContents: { id: string; text: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "demystifying-sentence-embeddings",
    title: "Demystifying Sentence Embeddings for Semantic Search",
    excerpt: "Learn how vector representations are transforming applicant matching, shifting from static keywords to contextual mapping.",
    date: "Jun 15, 2026",
    readTime: "6 min read",
    category: "AI",
    tags: ["NLP", "SentenceBERT", "Semantic Search", "Machine Learning"],
    tableOfContents: [
      { id: "introduction", text: "Introduction" },
      { id: "keywords-vs-vectors", text: "Keywords vs. Semantic Vectors" },
      { id: "how-sbert-works", text: "How Sentence-BERT Works" },
      { id: "matching-logic", text: "Computing Similarity Scores" },
      { id: "practical-takeaways", text: "Key Developer Takeaways" }
    ],
    content: `
# Demystifying Sentence Embeddings for Semantic Search

### Introduction
Traditional text search algorithms rely heavily on direct string matches. If a recruiter searches for "Software Engineer" and a candidate's resume lists "Full Stack Developer", static keyword scanners will fail to capture the link. Shifting to **semantic vector embeddings** solves this by mapping text blocks to multi-dimensional spaces where conceptual distance indicates similarity.

---

### Keywords vs. Semantic Vectors
Keyword parsing (such as TF-IDF) maps words to sparse, high-dimensional matrices. They record *frequency* but ignore *relationship*.
Vector embeddings model text in dense numerical grids. A concept is mapped to a vector coordinate:

\`\`\`python
# Conceptual representation of embedding mapping
resume_vector = model.encode("Skilled in developing machine learning models")
job_vector = model.encode("Experience with training neural classifiers")

similarity = cosine_similarity(resume_vector, job_vector)
print(f"Match score: {similarity * 100:.2f}%")
# Output: Match score: 87.40% (despite no identical words!)
\`\`\`

---

### How Sentence-BERT Works
Standard BERT models analyze token pairs sequentially, making comparative checks between thousands of documents extremely slow. **Sentence-BERT (SBERT)** uses Siamese neural structures to compute independent vector representations of input sentences.

SBERT passes inputs through identical transformer layers, generating fixed-size sentence vectors. This allows cosine similarity calculations to run in less than a millisecond, unlocking search capabilities on large databases.

---

### Computing Similarity Scores
Once we have vectors for the resume ($u$) and the job description ($v$), we run Cosine Similarity checks:

$$\\text{Similarity}(u, v) = \\frac{u \\cdot v}{\\|u\\| \\|v\\|}$$

This returns a coefficient between -1.0 and 1.0 (usually 0.0 to 1.0 in skill searches). Values closer to 1.0 indicate highly aligned resumes.

---

### Key Developer Takeaways
1. **Preprocessing matters**: Strip irrelevant markup, headers, and footer lines from PDFs before vector encoding to keep noise low.
2. **Select small models**: Standard models (like \`all-MiniLM-L6-v2\`) output 384 dimensions, load in 100ms, and are highly optimized for web server deployments.
3. **Cache aggressively**: Pre-compute and save candidate resume vectors. Only the job description query needs to be encoded dynamically at run time.
`
  },
  {
    slug: "building-realtime-websocket-apps",
    title: "Building Real-Time Web Apps with Socket.io & Next.js",
    excerpt: "A deep dive into managing synchronization loops, coordinate throttling, and optimistic UI updates for collaborative notice walls.",
    date: "May 28, 2026",
    readTime: "8 min read",
    category: "Projects",
    tags: ["Next.js", "WebSockets", "Socket.io", "Real-Time", "Tailwind CSS"],
    tableOfContents: [
      { id: "the-latency-challenge", text: "The Latency Challenge" },
      { id: "optimistic-ui", text: "Implementing Optimistic UI" },
      { id: "throttling-dispatches", text: "Throttling Drag Dispatches" },
      { id: "websocket-lifecycle", text: "React Websocket Lifecycle" }
    ],
    content: `
# Building Real-Time Web Apps with Socket.io & Next.js

### The Latency Challenge
When building cooperative canvases (like collaborative notice boards), users expect drag coordinates to sync instantly. However, routing every movement through a database before updating other clients introduces visual latency and jitter.

---

### Implementing Optimistic UI
Optimistic UI updates state *before* receiving confirmation from the server. If the user moves a post-it card, we instantly reposition it in the local viewport, assuming the dispatch will succeed.

\`\`\`javascript
// Client-side optimistic update reducer
function handleDrag(cardId, newPosition) {
  // 1. Instantly update local coordinate state
  setCards(prev => prev.map(c => c.id === cardId ? { ...c, position: newPosition } : c));
  
  // 2. Queue websocket payload in background
  socket.emit('card-drag', { id: cardId, position: newPosition });
}
\`\`/

If the server returns an error or collision log, we revert to the last validated coordinates, keeping the user interface fast and stable.

---

### Throttling Drag Dispatches
Broadcasting coordinates on every single mouse movement triggers hundreds of events per second, locking up browser threads. We must **throttle** updates, limiting dispatches to once every 50ms:

\`\`\`typescript
function throttle(func: Function, limit: number) {
  let inThrottle: boolean;
  return function(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}
\`\`\`

---

### React Websocket Lifecycle
Always clean up listeners in React hooks to prevent duplicate updates:

\`\`\`typescript
useEffect(() => {
  const handleIncomingDrag = (data: { id: string, position: { x: number, y: number } }) => {
    // Update coordinates of other players
    setCards(prev => prev.map(c => c.id === data.id ? { ...c, position: data.position } : c));
  };

  socket.on("card-moved", handleIncomingDrag);

  // Clean up listener on unmount
  return () => {
    socket.off("card-moved", handleIncomingDrag);
  };
}, []);
\`\`\`
`
  },
  {
    slug: "evaluating-ml-classifiers-clinical",
    title: "Evaluating ML Classifiers for Clinical Risk Diagnosis",
    excerpt: "Why raw accuracy is a dangerous metric in healthcare algorithms, and how to calibrate models for precision and sensitivity.",
    date: "Apr 12, 2026",
    readTime: "5 min read",
    category: "Machine Learning",
    tags: ["Machine Learning", "Scikit-Learn", "SVM", "Healthcare Data"],
    tableOfContents: [
      { id: "accuracy-trap", text: "The Accuracy Trap" },
      { id: "sensitivity-and-specificity", text: "Sensitivity vs. Specificity" },
      { id: "threshold-calibration", text: "Model Threshold Calibration" },
      { id: "clinical-implications", text: "Clinical Implications" }
    ],
    content: `
# Evaluating ML Classifiers for Clinical Risk Diagnosis

### The Accuracy Trap
If a diagnostic dataset contains 95% healthy subjects and only 5% sick patients, a classifier that simply marks everyone as "healthy" achieves **95% accuracy**. Yet, it is completely useless—and dangerous—because it fails to detect a single actual case of illness.

---

### Sensitivity vs. Specificity
In medical classifiers, we must monitor specific metrics:
- **Sensitivity (Recall)**: The proportion of actual positive cases identified correctly. High recall means very few sick patients go undiagnosed (low false negatives).
- **Precision**: The proportion of positive predictions that are correct. High precision means fewer false alarms.

---

### Model Threshold Calibration
By default, classifiers make positive predictions when calculated probability exceeds 0.5. In clinical settings, we frequently lower this threshold:

\`\`\`python
# Calibrate prediction threshold for clinical safety
probabilities = model.predict_proba(X_test)[:, 1]

# Set threshold to 0.35 to catch early indicators
custom_predictions = (probabilities >= 0.35).astype(int)
\`\`\`

This increases **Sensitivity** (catching more patients at risk) at the cost of a slight reduction in Precision (more follow-up screening requests), which is the correct trade-off in early diagnostic programs.

---

### Clinical Implications
1. **SMOTE Preprocessing**: Always balance training subsets before modeling to prevent bias towards majority classes.
2. **Interpretability**: Use SHAP values to explain *why* the model scored a profile high (e.g., glucose levels and age weighting).
`
  }
];
