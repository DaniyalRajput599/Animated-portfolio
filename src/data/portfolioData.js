const imagePath = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const portfolioData = {
  personal: {
    firstName: "Daniyal",
    lastName: "Mustafa",
    name: "Daniyal Mustafa",
    title: "Full Stack Developer (MERN Stack)",
    roles: ["FULL STACK DEVELOPER", "MERN STACK DEVELOPER", "UI/UX DESIGNER"],
    kicker:
      "HELLO — MY NAME IS DANIYAL MUSTAFA — FULL STACK DEVELOPER (MERN STACK)",
    headlineLine1: "HI I'M",
    headlineLine2: "DANIYAL",
    subheadlineLines: [
      "Full Stack Developer building",
      "complete web applications with",
      "the MERN stack — clean code,",
      "smooth interfaces, real results.",
    ],
    email: "danyalr733@gmail.com",
    phone: "+923467584980",
    status: "Available for freelance & full-time opportunities",
    avatar: imagePath("about-pic.jpg"),
    poster: `${import.meta.env.BASE_URL}images/daniyal-portfolio-poster.webp`,
    backPoster: `${import.meta.env.BASE_URL}images/daniyal-gct-bhakkar-card.webp`,
    workspaceHero: imagePath("workspace-hero.svg"),
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  },

  socials: [
    { name: "Call Me", url: "tel:+923467584980", label: "+92 346 758 4980" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/daniyal-mustafa-519129403/",
      label: "linkedin.com/in/daniyal-mustafa",
    },
    {
      name: "GitHub",
      url: "https://github.com/daniyalrajput599",
      label: "github.com/daniyalrajput599",
    },
  ],

  carouselImages: {
    row1: [
      imagePath("project-01.svg"),
      imagePath("project-02.svg"),
      imagePath("project-03.svg"),
      imagePath("project-04.svg"),
      imagePath("workspace-hero.svg"),
    ],
    row2: [
      imagePath("project-04.svg"),
      imagePath("project-03.svg"),
      imagePath("project-02.svg"),
      imagePath("project-01.svg"),
      imagePath("workspace-hero.svg"),
    ],
  },

  about: {
    heading: "About Me",
    paragraphs: [
      "Hello, I'm Daniyal Mustafa — a Full Stack Developer specialising in the MERN stack (MongoDB, Express, React, Node.js). I build complete web applications from database to interface: fast, responsive, and designed around the people who use them.",
      "Alongside my studies, I keep learning new tools and technologies so every project I ship is better than the last. Clean code, honest communication, and work that actually solves the problem — that is how I build.",
    ],
    stats: [
      { number: "5+", label: "Experience" },
      { number: "7+", label: "Projects" },
      { number: "4+", label: "Happy Clients" },
    ],
    skillsPills: [
      { name: "Figma", color: "#A259FF" },
      { name: "React", color: "#61DBFB" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "GSAP", color: "#88CE02" },
      { name: "UI/UX", color: "#FFFFFF" },
    ],
  },

  experience: [
    {
      year: "2026",
      role: "Full Stack Developer (MERN Stack)",
      desc: "Building complete web applications with MongoDB, Express, React and Node.js — from database design and APIs to polished, animated interfaces.",
      stack: "MongoDB • Express • React • Node.js • GSAP",
    },
    {
      year: "2025",
      role: "UI/UX Designer & Frontend Developer",
      desc: "Designed modern interfaces with a focus on simplicity, usability and a smooth user experience.",
      stack: "Figma • UI/UX • Frontend • GSAP",
    },
    {
      year: "2024",
      role: "Learning & Experimentation",
      desc: "Learning and experimenting with new technologies, frameworks, and design patterns to stay ahead in the field.",
      stack: "HTML • CSS • JavaScript • React • GSAP",
    },
    {
      year: "2023",
      role: "Started as a Front-End Web Designer",
      desc: "Began my journey as a Front-End Web Designer & UI/UX Designer, creating visually appealing and user-friendly web applications.",
      stack: "MERN Stack • React • Tailwind CSS • GSAP",
    },
  ],

  projects: [
    {
      id: "01",
      title: "Gct Bhakkar",
      tagline: "01 // E-COMMERCE & WEBGL",
      desc: "Modern e-commerce platform built for high conversion and smooth UX.",
      image: imagePath("project-01.svg"),
      tags: ["React", "Tailwind CSS", "GSAP", "Zustand", "Stripe API"],
      features: [
        "Interactive 3D product inspection and dynamic lighting",
        "Optimistic UI checkout flow with real-time tax calculation",
        "Sub-100ms page transitions with ScrollTrigger coordination",
        "Fully responsive layout supporting touch and trackpad gestures",
      ],
      metrics: {
        "Conversion Boost": "+38%",
        "Load Time": "0.6s",
        Lighthouse: "99/100",
      },
    },
    {
      id: "02",
      title: "Daily EOD FORm<",
      tagline: "Doctor and Patient Management System",
      desc: "it's help the owner to manage their daily operations.",
      image: imagePath("project-02.svg"),
      tags: ["Next.js", "FastAPI", "PyTorch", "GSAP", "Tailwind"],
      features: [
        "Real-time botanical classification pipeline with <12ms latency",
        "Audio-reactive ambient visualizer synchronized with user scrolling",
        "Parametric SVG nature visualizations rendered at 60 FPS",
        "Comprehensive brand book & interactive design token repository",
      ],
      metrics: {
        "Classification Accuracy": "99.4%",
        "Samples Analyzed": "4.2M+",
        "Avg Session": "4m 12s",
      },
    },
    {
      id: "03",
      title: "Cinematic Studio",
      tagline:
        "IT'S the creative studio website with cinematic storytelling experience.",
      desc: "Creative studio website with cinematic storytelling experience.",
      image: imagePath("project-03.svg"),
      tags: ["React", "GSAP ScrollTrigger", "Tailwind CSS", "Lenis", "Figma"],
      features: [
        "ready to use cinematic storytelling framework with scroll-driven narrative",
        "Custom magnetic cursor interactions with context-aware previews",
        "most advanced scroll-triggered animations and transitions",
        "Recipient of multiple international CSS and FWA web awards",
      ],
      metrics: {
        "Industry Awards": "3x FWA",
        "Scroll Completion": "89%",
        "Client Retention": "100%",
      },
    },
    {
      id: "04",
      title: "Online Appointment system",
      tagline: "04 // AI REASONING & AUTOMATION",
      desc: "AI system which understands your problem and provides solutions.",
      image: imagePath("project-04.svg"),
      tags: ["FastAPI", "React", "WebSockets", "Docker", "Tailwind CSS"],
      features: [
        "Low-latency streaming token inference with syntax highlighted diffs",
        "Interactive agent node graph visualization with auto-layout",
        "Sandboxed code execution environment with live console telemetry",
        "Granular token cost tracking and latency telemetry instrumentation",
      ],
      metrics: {
        Throughput: "100k tok/s",
        Latency: "14ms",
        "System Uptime": "99.98%",
      },
    },
  ],

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "GSAP",
    "Figma",
    "Node",
    "Next",
    "Express",
    "EJS",
    "SQL",
    "Frontend",
    "UI/UX",
    "Tailwind CSS",
    "Zustand",
    "FastAPI",
  ],
};