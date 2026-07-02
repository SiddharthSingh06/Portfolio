const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Parse .env manually
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf-8');
  envConfig.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      }
      process.env[key] = value.trim();
    }
  });
}

const DB_URI = process.env.DB_URI;
const DB_NAME = process.env.DB_NAME || "nevo";

if (!DB_URI) {
  console.error("❌ DB_URI not found in .env file!");
  process.exit(1);
}

// Experience schema definition
const experienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, default: "Present" },
  hide: { type: Boolean, default: false },
  sortIndex: { type: Number, required: true }
}, { timestamps: true });

const Experience = mongoose.models.Experience || mongoose.model('Experience', experienceSchema);

// Project schema definition
const projectSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  year: { type: Number, required: true },
  liveUrl: { type: String },
  sourceCode: { type: String },
  description: { type: String, required: true },
  features: { type: [String], required: true, default: [] },
  techStack: { type: [String], required: true, default: [] },
  thumbnail: { type: String, required: true },
  sortIndex: { type: Number, required: true, default: 999 },
  slug: String,
  hide: { type: Boolean, default: false }
}, { timestamps: true });

projectSchema.pre('save', function (next) {
  this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  next();
});

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);

// Stack schema definition
const stackSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  type: {
    type: String,
    enum: ["frontend", "backend", "mobile", "testing", "tools", "studying"],
    required: true,
  },
  sortIndex: { type: Number, required: true, default: 999 },
  hide: { type: Boolean, default: false }
}, { timestamps: true });

const Stack = mongoose.models.Stack || mongoose.model('Stack', stackSchema);

// Sample Data
const sampleExperiences = [
  {
    title: "Treasurer",
    company: "IEEE Student Chapter, BVDUET NM",
    startDate: "Jun 2026",
    endDate: "Present",
    sortIndex: 1,
    hide: false
  },
  {
    title: "Technical Team Lead",
    company: "E-Cell, BVDU DET NM",
    startDate: "Aug 2025",
    endDate: "Jun 2026",
    sortIndex: 2,
    hide: false
  }
];

const sampleProjects = [
  {
    name: "AI-Driven Mental Health Support Chatbot",
    year: 2026,
    liveUrl: "",
    sourceCode: "https://github.com/SiddharthSingh06",
    description: "Built a full-stack mental health chatbot for Indian users with a FastAPI backend and React + TypeScript frontend; integrated transformer-based emotion detection (RoBERTa, 28 emotion categories) and DialoGPT for empathetic response generation.",
    features: [
      "Real-time crisis keyword detection and severity scoring",
      "Automatic surfacing of Indian helpline resources (KIRAN, Vandrevala Foundation)",
      "Modular, swappable model architecture supporting 5+ emotion detection and response models"
    ],
    techStack: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Hugging Face"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    sortIndex: 1,
    hide: false
  },
  {
    name: "Vaultrix",
    year: 2025,
    liveUrl: "",
    sourceCode: "https://github.com/SiddharthSingh06",
    description: "Engineered a full-stack image vault with Firebase Auth, Firestore for metadata, and ImgBB API for CDN hosting; implemented UUID-based public share links and a server-side proxy download route.",
    features: [
      "Interactive gallery with live client-side search, sort, and filter controls",
      "Optimistic UI updates on deletion and a dual-confirm modal",
      "Neo-Brutalist UI system with custom shadow/border tokens"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Firebase", "ImgBB API", "Tailwind CSS"],
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    sortIndex: 2,
    hide: false
  },
  {
    name: "Smart Kirana Store",
    year: 2025,
    liveUrl: "",
    sourceCode: "https://github.com/SiddharthSingh06",
    description: "Built an end-to-end ML dashboard for Indian kirana (grocery) stores featuring Linear Regression and Random Forest models trained on sales data.",
    features: [
      "Operations-research inventory control (EOQ, Safety Stock, Reorder Point)",
      "Interactive EDA, side-by-side model comparison",
      "Smart alerts for demand spikes and a production-ready CSV report exporter"
    ],
    techStack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Plotly"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    sortIndex: 3,
    hide: false
  }
];

const sampleStacks = [
  // Frontend
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", type: "frontend", sortIndex: 1 },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", type: "frontend", sortIndex: 2 },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", type: "frontend", sortIndex: 3 },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", type: "frontend", sortIndex: 4 },
  
  // Backend
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", type: "backend", sortIndex: 5 },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", type: "backend", sortIndex: 6 },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", type: "backend", sortIndex: 7 },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", type: "backend", sortIndex: 8 },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", type: "backend", sortIndex: 9 },
  
  // Tools
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", type: "tools", sortIndex: 10 },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", type: "tools", sortIndex: 11 },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", type: "tools", sortIndex: 12 }
];

async function seed() {
  try {
    console.log(`Connecting to MongoDB (database: ${DB_NAME})...`);
    await mongoose.connect(DB_URI, { dbName: DB_NAME });
    console.log("Connected successfully!");

    // Clear collections
    console.log("Clearing existing collections...");
    await Experience.deleteMany({});
    await Project.deleteMany({});
    await Stack.deleteMany({});
    console.log("Collections cleared.");

    // Seed Experiences
    console.log("Seeding experiences...");
    await Experience.insertMany(sampleExperiences);
    console.log(`✅ Seeded ${sampleExperiences.length} experiences.`);

    // Seed Projects
    console.log("Seeding projects...");
    // Project uses pre-save to slugify, so we save them individually
    for (const proj of sampleProjects) {
      const newProj = new Project(proj);
      await newProj.save();
    }
    console.log(`✅ Seeded ${sampleProjects.length} projects.`);

    // Seed Stacks
    console.log("Seeding tech stacks...");
    await Stack.insertMany(sampleStacks);
    console.log(`✅ Seeded ${sampleStacks.length} stacks.`);

    console.log("\n🎉 Database seeded successfully!");

  } catch (error) {
    console.error("❌ Seeding failed with error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

seed();
