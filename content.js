export const profile = {
  name: "Atharva Waykar",
  title: "Software engineering, ML, cloud, and full-stack systems",
  location: "Atlanta, GA",
  summary:
    "Georgia Tech computer science student focused on software engineering, cloud systems, and machine learning, with experience building products, research tools, and data-driven applications.",
  focusAreas: [
    "Full-stack product engineering",
    "Cloud data pipelines",
    "Machine learning systems",
    "Drone and UAV tooling",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/atharva-waykar/",
    github: "https://github.com/AtharvaWaykar",
    email: "mailto:atharvawaykarapp@gmail.com",
    resume: "resume.pdf",
  },
};

export const stats = [
  {
    value: "8",
    label: "featured projects",
    detail: "AI detection, inventory, UAV, Spotify, ML, and full-stack apps.",
  },
  {
    value: "20+",
    label: "teammates led",
    detail: "Led a large undergraduate UAV team.",
  },
  {
    value: "50%",
    label: "lower latency",
    detail: "Latency reduction from the drone pipeline work.",
  },
  {
    value: "2",
    label: "Google Cloud certs",
    detail: "ML Engineer and Associate Cloud Engineer.",
  },
];

export const experiences = [
  {
    organization: "Experimental Flights",
    role: "GATech VIP Undergraduate Researcher",
    timeframe: "August 2023 - January 2026",
    location: "Georgia Institute of Technology",
    bullets: [
      "Led a 20+ member team on UAV wildfire detection and reconnaissance work.",
      "Built a React app for live drone monitoring, GPS tracking, and video streaming.",
      "Improved the cloud pipeline to cut latency by 50%.",
    ],
  },
  {
    organization: "Sam's Club",
    role: "Member Assistant",
    timeframe: "May 2023 - August 2023",
    location: "",
    bullets: [
      "Helped customers find products around the store.",
      "Assisted with cart management and member support.",
    ],
  },
  {
    organization: "Alliance Engineering, Planning + Surveying",
    role: "Intern",
    timeframe: "Feb 2022 - May 2022",
    location: "Alpharetta, Georgia, United States",
    bullets: [
      "Revised stormwater and sanitary sewer plans.",
      "Learned more CAD tools including AutoCAD and Civil 3D.",
      "Assisted with hydrology reports and land planning problem-solving.",
      "Planned drone and LiDAR land mapping support for the survey team.",
      "Completed 80+ internship hours.",
    ],
  },
  {
    organization: "California Pizza Kitchen",
    role: "Take Out Waiter",
    timeframe: "May 2022 - August 2022",
    location: "",
    bullets: [
      "Worked in a fast-paced environment while fulfilling thousands of orders.",
      "Handled customer service over the phone and in the restaurant.",
    ],
  },
  {
    organization: "iVue Robotics",
    role: "Intern",
    timeframe: "Aug 2021 - Dec 2021",
    location: "Cumming, Georgia, United States",
    bullets: [
      "Joined software team meetings on drone physics and human-detection systems.",
      "Developed a laser tag module that could fly a drone and play laser tag.",
      "Used multimeters and soldering irons while learning electrical concepts.",
      "Worked with an electrical engineer on drone and small module development.",
      "Completed 80 hours of internship work.",
    ],
  },
];

export const experience = experiences[0];

export const certifications = [
  {
    issuer: "Google Cloud",
    name: "Professional Machine Learning Engineer",
    date: "August 2025",
    href: "https://www.credly.com/badges/88482d4f-44bb-4635-ae6c-f8fa1b66c7d5/public_url",
  },
  {
    issuer: "Google Cloud",
    name: "Associate Cloud Engineer",
    date: "June 2025",
    href: "https://www.credly.com/badges/e228dfba-7f80-4d7d-9c89-642c112472be",
  },
];

export const projects = [
  {
    title: "ZonePacer",
    date: "May 2026",
    accent: "#2563eb",
    summary:
      "Garmin Connect IQ heart-rate training data field with vibration-based pacing cues.",
    bullets: [
      "Monitors live heart rate and helps athletes stay in a target zone during workouts.",
      "Supports Garmin zone mode, custom BPM ranges, manual warnings, cooldowns, and warmup suppression.",
      "Launched on the official Garmin Connect IQ store with 500+ users.",
    ],
    tags: ["Garmin", "Connect IQ", "Wearables", "Health"],
    media: [
      {
        type: "image",
        src: "media/zonepacer-watch.png",
        alt: "ZonePacer watch screenshot showing live BPM, target zone, and on-target state",
        fit: "contain",
      },
    ],
    links: [
      {
        label: "Garmin store",
        href: "https://apps.garmin.com/apps/15b57fc6-60b9-4d08-beb2-716c2d6a5b11",
      },
    ],
  },
  {
    title: "OmniDetect",
    date: "April 2026",
    accent: "#a855f7",
    summary: "Image detector for AI-generated versus human-made content.",
    bullets: [
      "Fine-tuned ResNet-50 to distinguish AI-generated images from real images.",
      "Compared the base model against a trained model on the unseen ArtiFact test set.",
      "Measured improvements with accuracy, precision, recall, F1, AUC, ROC curves, and confusion matrices.",
    ],
    tags: ["Machine Learning", "Computer Vision", "ResNet-50", "PyTorch", "Evaluation"],
    media: [
      {
        type: "image",
        src: "media/omnidetect-image-results.svg",
        alt: "OmniDetect image detection evaluation dashboard comparing base and trained ResNet-50",
        fit: "contain",
      },
    ],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/OmniDetect" },
    ],
  },
  {
    title: "VectorStore",
    date: "April 2026",
    accent: "#34d399",
    summary: "Inventory management app with multimodal input and AI search.",
    bullets: [
      "Supports text, voice, and camera item entry.",
      "Uses embeddings, vision, and voice tools to speed up cataloging and search.",
    ],
    tags: ["JavaScript", "Transformers.js", "Computer Vision", "Voice", "Search"],
    media: [
      {
        type: "youtube",
        src: "https://www.youtube.com/watch?v=itImgArSofY",
        alt: "VectorStore demo video",
      },
    ],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/VectorStore" },
      { label: "Live product", href: "https://waykar.vectorstore.pro/" },
      { label: "Watch video", href: "https://www.youtube.com/watch?v=itImgArSofY" },
    ],
  },
  {
    title: "UAV Data Analytics Pipeline",
    date: "September 2025",
    accent: "#38bdf8",
    summary: "Cloud pipeline for drone telemetry and video streaming.",
    bullets: [
      "Moves telemetry through Pub/Sub, Cloud Functions, and Firestore.",
      "Streams drone video with RTMP, FFmpeg, and HLS.",
    ],
    tags: ["Google Cloud", "Pub/Sub", "Firestore", "FFmpeg", "HLS", "RTMP"],
    media: [],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/drone-video-simulator" },
    ],
  },
  {
    title: "League of Legends ML Win Predictor",
    date: "August 2025",
    accent: "#f59e0b",
    summary: "Bayesian model that predicts League of Legends match outcomes.",
    bullets: [
      "Trained a Bayesian neural network on 100K match drafts.",
      "Built a feature pipeline and simulation view for win probabilities.",
    ],
    tags: ["PyTorch", "Pyro", "Vertex AI", "Feature Engineering", "Simulation"],
    media: [],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/LolModel.git" },
    ],
  },
  {
    title: "Flight Control DBMS",
    date: "March 2025",
    accent: "#fb7185",
    summary: "Airline management app with forms and flight views.",
    bullets: [
      "Built a React interface for airline workflows.",
      "Connected Flask APIs to MySQL for scheduling, planes, and passengers.",
      "Added menu screens, airplane entry forms, and live flight tables.",
    ],
    tags: ["React", "Flask", "MySQL", "PyMySQL", "Data Viz"],
    media: [
      {
        type: "image",
        src: "media/airline-menu.jpeg",
        alt: "Airline management system main menu",
        fit: "contain",
      },
      {
        type: "image",
        src: "media/airline-add-airplane.jpeg",
        alt: "Add airplane form in the airline management system",
        fit: "contain",
      },
      {
        type: "image",
        src: "media/airline-flights-in-air.jpeg",
        alt: "Flights in the air table in the airline management system",
        fit: "contain",
      },
    ],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/airline-management-system" },
    ],
  },
  {
    title: "Spotify Wrapped",
    date: "April 2024",
    accent: "#8b5cf6",
    summary: "Android app that visualizes Spotify Wrapped data.",
    bullets: [
      "Built with a team of six to creatively display Spotify Wrapped data.",
      "Pulled data from Spotify APIs and showed top songs, top artists, and album art.",
      "Added automatic audio playback and a simple, user-friendly interface.",
    ],
    tags: ["Video", "Demo", "Spotify"],
    media: [
      {
        type: "youtube",
        src: "https://www.youtube.com/watch?v=V-QM1cKHdtA",
        alt: "Spotify Wrapped demo video",
      },
    ],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/SpotifyApp" },
      { label: "Watch video", href: "https://www.youtube.com/watch?v=V-QM1cKHdtA" },
    ],
  },
  {
    title: "Atmos Clock",
    date: "Feb 2023",
    accent: "#14b8a6",
    summary: "Weather-based Java project with a digital clock interface.",
    bullets: [
      "Built with a five-person team to suggest weather-appropriate clothing for students.",
      "Implemented the front-end and the sorting logic that mapped weather API data to clock colors.",
    ],
    tags: ["Java", "Weather API", "UI", "Team Project"],
    media: [],
    links: [
      { label: "GitHub repo", href: "https://github.com/AtharvaWaykar/AtmosClock" },
      { label: "Devpost", href: "https://devpost.com/software/the-atmos-clock" },
    ],
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Java", "Python", "SQL", "C", "JavaScript"],
  },
  {
    category: "Libraries and tools",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "PyTorch",
      "TensorFlow",
      "Google Cloud Platform",
      "MySQL",
      "Firebase",
      "Docker",
      "Git",
    ],
  },
];
