export interface TimelineItem {
  id: string;
  year: string;
  type: "Education" | "Hackathon" | "Certificate" | "Project" | "Achievement";
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export const timelineItems: TimelineItem[] = [
  {
    id: "edu-btech",
    year: "2023 - Present",
    type: "Education",
    title: "B.Tech in Computer Science (Artificial Intelligence)",
    subtitle: "Undergraduate Student | Engineering College",
    description: "Deepening focus in AI & Machine Learning. Relevant coursework: Neural Networks, Data Structures & Algorithms, Database Management, and Cloud Architectures. Maintaining a 9.2+ CGPA.",
    iconName: "GraduationCap"
  },
  {
    id: "hack-techfest",
    year: "Oct 2025",
    type: "Hackathon",
    title: "Winner: AI Innovation Track",
    subtitle: "Campus Hackathon 2025",
    description: "Led a team of three to build the early prototype of the 'AI Resume Screening System' in 36 hours. Scored highest in utility, presentation, and model performance metrics.",
    iconName: "Trophy"
  },
  {
    id: "cert-deeplearning",
    year: "Aug 2025",
    type: "Certificate",
    title: "Deep Learning Specialization",
    subtitle: "DeepLearning.AI | Coursera",
    description: "Verified certificate covering neural network structures, convolution systems (CNNs), parameter tuning, and structural AI models.",
    iconName: "Award"
  },
  {
    id: "proj-noticeboard",
    year: "Jun 2025",
    type: "Project",
    title: "Launched Real-time Community Notice Board",
    subtitle: "Collaborative Application",
    description: "Architected and built a WebSocket-based notice wall allowing students to pin announcements and sync details instantly, achieving sub-100ms lag.",
    iconName: "FolderGit2"
  },
  {
    id: "cert-ml-andrewng",
    year: "Jan 2025",
    type: "Certificate",
    title: "Supervised Machine Learning",
    subtitle: "Stanford Online & DeepLearning.AI",
    description: "Studied regression algorithms, classification modeling, gradient descent optimization, and SVM architectures with Andrew Ng.",
    iconName: "Award"
  },
  {
    id: "proj-attendance",
    year: "Oct 2025",
    type: "Project",
    title: "Smart Attendance System",
    subtitle: "Biometric Vision Portal",
    description: "Built a computer vision check-in portal combining FaceNet embeddings, MTCNN horizontal alignment, and MediaPipe EAR blink tracking, persisting data in MongoDB Atlas.",
    iconName: "FolderGit2"
  },
  {
    id: "hack-state",
    year: "Sep 2024",
    type: "Hackathon",
    title: "Finalist: Smart City Developer Contest",
    subtitle: "State Hackathon",
    description: "Built a collaborative smart city mapping dashboard, highlighting Mapbox integration and low-latency database queries.",
    iconName: "Trophy"
  }
];
