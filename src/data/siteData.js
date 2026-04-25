/* ─── ALL SITE DATA ─── */

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About us" },
  { id: "services", label: "Services", isDropdown: true },
  { id: "portfolio", label: "Portfolios" },
  { id: "contact", label: "Contact us", isCta: true },
];

export const SERVICE_DROPDOWN = [
  { id: "software", label: "Software Engineering" },
  { id: "ai", label: "AI & Data Solutions" },
  { id: "it", label: "IT Services & Support" },
  { id: "digital", label: "Digital Transformation" },
  { id: "cloud", label: "Cloud & Infrastructure" },
  { id: "design", label: "Graphic & UI/UX Design" },
];

export const LANDING = {
  hero: {
    subtitle: "A UX-Driven Creative Agency, Not a Design Expense",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&q=80",
    bgVideo: "/assets/hero-video.mp4",
    marquee: "DIGITAL TRANSFORMATION  +  SOFTWARE DEVELOPMENT  +  AI & DATA  +  CLOUD SERVICES  +  CYBERSECURITY  +  ",
  },
  about: {
    label: "About us",
    heading: ["Crafted Ideas.", "Curated Strategies.", "Start telling your", "own story"],
    description: "We craft extraordinary strategies that go into the heart of the people and understand their needs. We are a team of the best and most professional experts with 10+ years of experience in the field of digital transformation. Our capabilities include software development, AI & data intelligence, cloud services, IT services, and seamless software solutions tailored to our clients' needs.",
  },
  whatWeDo: {
    label: "Services",
    title: "What we do",
    image: "https://images.unsplash.com/photo-1677442135136-760c813028c4?w=1200&q=80",
  },
  serviceFeature: {
    title: ["Digital Transformation", "Consulting"],
    description: "We help global enterprises define their new path of transformation. Our consultants identify inefficiencies, leverage emerging technologies, and build a cohesive digital roadmap that aligns with your core business goals, ensuring long-term scalability and market leadership.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  },
  recentProjects: {
    label: "Portfolio",
    title: "Recent Projects",
    projects: [
      { title: "Street-Smart Digital Ecosystem", desc: "Transforming Urban Spaces into Intelligent Advertising Networks", tag: "#webdesign", image: "/assets/project-banner.png" },
      { title: "Street-Smart Digital Ecosystem", desc: "Transforming Urban Spaces into Intelligent Advertising Networks", tag: "#webdesign", image: "/assets/project-banner.png" },
      // { title: "Street-Smart Digital Ecosystem", desc: "Transforming Urban Spaces into Intelligent Advertising Networks", tag: "#webdesign", image: "/assets/project-banner.png" },
      // { title: "Street-Smart Digital Ecosystem", desc: "Transforming Urban Spaces into Intelligent Advertising Networks", tag: "#webdesign", image: "/assets/project-banner.png" },
    ],
  },
  whyChoose: {
    label: "Solutions",
    title: "Why choose Rising sun",
    rotatingItems: ["Global Expertise", "Intelligent Automation", "Scalable Enterprise Solutions", "Secure Infrastructure"],
    description: "Presence in 30+ countries with native understanding of regional markets and regulatory landscapes.",
  },
  techEcosystem: {
    label: "Frameworks",
    title: "Our Technology Ecosystem",
    tools: [
      { name: "PS", image: "/assets/tech/ps.png" },
      { name: "AI", image: "/assets/tech/ai.png" },
      { name: "XD", image: "/assets/tech/xd.png" },
      { name: "React", image: "/assets/tech/react.png" },
      { name: "JS", image: "/assets/tech/js.png" },
      { name: "BS", image: "/assets/tech/bootstrap.png" },
      { name: "CSS", image: "/assets/tech/css.png" },
      { name: "HTML", image: "/assets/tech/html.jpg" },
      { name: "NODE", image: "/assets/tech/node.png" },
      { name: "MONGO", image: "/assets/tech/mongo.png" },
      { name: "PY", image: "/assets/tech/py.png" },
      { name: "AWS", image: "/assets/tech/aws.png" },
      { name: "Figma", image: "/assets/tech/figma.png" },
      { name: "GIT", image: "/assets/tech/git.png" },
      { name: "R", image: "/assets/tech/r.png" },
    ],
    description: "We design and deploy global digital ecosystems powered by AI intelligence, secure cloud architecture, and enterprise software platforms. Our capabilities include smart city infrastructure, data-driven decision systems, cybersecurity resilience, and scalable managed services for future-ready organizations.",
  },
  team: {
    label: "Our Team",
    title: "A Team of Rising Sun",
    members: [
      { name: "Daniel Reyes", role: "CEO", image: "/assets/team/DanielReyes.png", desc: "Leads the global vision and strategic direction of Rising Sun Globalized Firm. The CEO focuses on building international partnerships, expanding market presence, and aligning innovation with business growth. With a strong emphasis on global intelligence and digital transformation, the CEO ensures every solution delivers measurable value." },
      { name: "Michael Tanaka", role: "CTO", image: "/assets/team/MichaelTanaka.png", desc: "Drives the technology strategy and oversees all engineering operations. The CTO architects scalable solutions, evaluates emerging technologies, and ensures technical excellence across every project delivered." },
      { name: "Jonathan Clarke", role: "COO", image: "/assets/team/JonathanClarke.png", desc: "Manages day-to-day operations and ensures seamless delivery across all business units. The COO optimizes processes, manages resources, and maintains operational excellence at scale." },
      { name: "Sophia Martinez", role: "UX Designer", image: "/assets/team/SophiaMartinez.png", desc: "Crafts intuitive user experiences and leads the design vision. Sophia ensures every interface is accessible, beautiful, and aligned with user needs and business objectives." },
    ],
  },
  customSolutions: {
    heading: ["Custom Solutions", "For Your Business"],
    items: [
      { num: "01", label: "Web Development", active: true },
      { num: "02", label: "WordPress Customization" },
      { num: "03", label: "Web UX/UI" },
      { num: "04", label: "Website Migration" },
      { num: "05", label: "Shopify Customization" },
    ],
    preview: {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
      title: "Web Development",
      desc: "Fast, scalable, custom websites built to perform.",
    },
  },
  serviceBanner: {
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80",
    title: "Digital Transformation Consulting",
    desc: "We help global enterprises define their new path of transformation.",
  },
};

export const ABOUT = {
  hero: {
    label: "About us",
    heading: ["Know about our", "digital agency"],
    description:
      "Rising Sun Globalized Firm is dedicated to the dawn of global intelligence and the new path of digital transformation for enterprises worldwide. By combining innovative technology solutions with a global perspective, we deliver scalable IT solutions that empower businesses to lead in a connected world.",
  },
  vision: {
    icon: "🌐",
    title: "Our Vision",
    text: "RISING SUN Globalized Firm is dedicated to the dawn of global intelligence and the new path of digital transformation for enterprises worldwide.",
  },
  visionCard: {
    icon: "🌐",
    title: "Global Leadership",
    text: "To be the world's most trusted partner in digital transformation, connecting enterprises across continents with intelligent infrastructure.",
  },
  approach: {
    title: "Our Approach",
    subtitle: "A proven methodology that combines strategic thinking, technical excellence, and unwavering commitment to client success.",
    steps: [
      { num: "01", title: "Listen & Understand", desc: "Deep discovery sessions to understand your business challenges, goals, and unique market position.", icon: "🎯" },
      { num: "02", title: "Strategic Design", desc: "Crafting innovative solutions with global best practices, scalable architectures, and future-proof technologies.", icon: "💡" },
      { num: "03", title: "Agile Implementation", desc: "Iterative development with continuous feedback, minimal disruption, and transparent communication throughout.", icon: "✍️" },
      { num: "04", title: "Continuous Optimization", desc: "Ongoing monitoring, performance tuning, and strategic enhancements to keep you ahead.", icon: "🚀" },
    ],
  },
  team: {
    label: "OUR TEAM",
    title: "A Team of Rising Sun",
    members: [
      { name: "Daniel Reyes", role: "CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
      { name: "Michael Tanaka", role: "CTO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80" },
      { name: "Jonathan Clarke", role: "COO", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80" },
      { name: "Sophia Martinez", role: "UX Designer", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
    ],
  },
};

export const SOFTWARE = {
  hero: {
    category: "Software Development",
    title: "Global Enterprise Software Development",
    description:
      "We design and develop scalable, secure, and intuitive custom software tailored to complex enterprise needs. Leveraging cutting-edge stacks like Python, Java, JavaScript, we deliver powerful applications that operate seamlessly across borders and devices.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  },
  solutions: [
    { num: "01", label: "Web Development", active: true },
    { num: "02", label: "WordPress Customization" },
    { num: "03", label: "Web UX/UI" },
    { num: "04", label: "Website Migration" },
    { num: "05", label: "Shopify Customization" },
  ],
  solutionPreview: {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
    title: "Web Development",
    desc: "Fast, scalable, custom websites built to perform. Designed with code that's clean, secure, and optimized.",
  },
};

export const AI = {
  hero: {
    category: "AI Development",
    title: "AI & Data Intelligence",
    description:
      "Capitalize on the dawn of global intelligence. We integrate Advanced AI, Machine Learning models, and predictive analytics to transform your raw data into actionable business foresight. We build intelligence engines that autonomously solve complex tasks and drive smarter decision-making.",
    image: "https://images.unsplash.com/photo-1677442135136-760c813028c4?w=800&q=80",
  },
  capabilities: [
    { icon: "🧠", title: "Machine Learning", desc: "Custom ML models trained on your data for predictive insights and intelligent automation." },
    { icon: "📊", title: "Data Analytics", desc: "Transform raw data into actionable business intelligence dashboards and reports." },
    { icon: "🤖", title: "AI Automation", desc: "Intelligent process automation that reduces costs, errors, and operational overhead." },
    { icon: "💬", title: "NLP & Chatbots", desc: "Natural language processing solutions for customer engagement and support." },
  ],
};

export const DIGITAL = {
  hero: {
    category: "Digital Transformation",
    title: "Digital Transformation Consulting",
    description:
      "We help global enterprises define their new path of transformation. Our consultants identify inefficiencies, leverage emerging technologies, and build a cohesive digital roadmap that aligns with your core business goals, ensuring long-term scalability and market leadership.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  },
  steps: [
    { num: "01", title: "Assessment", desc: "Deep-dive analysis of current processes, technology stack, and market position.", icon: "🔍" },
    { num: "02", title: "Strategy", desc: "Crafting a digital roadmap aligned with business goals and industry trends.", icon: "📋" },
    { num: "03", title: "Implementation", desc: "Agile execution with continuous feedback loops and minimal disruption.", icon: "⚡" },
    { num: "04", title: "Optimization", desc: "Ongoing monitoring, performance tuning, and strategic enhancements.", icon: "📈" },
  ],
};

export const CLOUD = {
  hero: {
    category: "Cloud Services",
    title: "Cloud Infrastructure & Multi-Cloud Services",
    description:
      "We architect and manage robust cloud environments that scale with your global ambition. Whether you require a private, public (AWS, Azure, GCP), or multi-cloud strategy, our experts ensure cost-efficiency, resource elasticity, and maximum agility for your critical operations.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
  },
  platforms: [
    { icon: "☁️", name: "AWS", desc: "Amazon Web Services architecture, migration, and managed services." },
    { icon: "🔷", name: "Azure", desc: "Microsoft Azure cloud solutions for enterprise workloads." },
    { icon: "🌐", name: "GCP", desc: "Google Cloud Platform for data-intensive and AI-driven applications." },
    { icon: "🔗", name: "Multi-Cloud", desc: "Hybrid and multi-cloud strategies for maximum flexibility and resilience." },
  ],
};

export const IT = {
  hero: {
    category: "IT Services & Support",
    title: "Global Managed IT Services & Support",
    description:
      "Ensure optimal, 24/7 technical operations with our dedicated managed services. We provide continuous infrastructure monitoring, technical support across all global time zones, and predictive maintenance, giving you the peace of mind to focus on global scaling.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
  },
  offerings: [
    { icon: "🛡️", title: "24/7 Monitoring", desc: "Round-the-clock infrastructure monitoring and incident response." },
    { icon: "🔧", title: "Help Desk Support", desc: "Multi-tier technical support across all global time zones." },
    { icon: "⚙️", title: "Infrastructure Management", desc: "Server, network, and database administration and optimization." },
    { icon: "🔒", title: "Cybersecurity", desc: "Zero-trust architectures, penetration testing, and compliance." },
  ],
};

export const DESIGN = {
  hero: {
    category: "Design Services",
    title: "Graphic & UI/UX Design",
    description:
      "Ensure impactful and user-centric digital experiences with our integrated design services. We combine high-quality visual design with intuitive UX strategies to create engaging, consistent, and scalable digital products.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80",
  },
  services: [
    { icon: "🎨", title: "UI/UX Design", desc: "User-centered interface design that delights and converts." },
    { icon: "✏️", title: "Brand Identity", desc: "Logo, typography, color systems, and brand guidelines." },
    { icon: "📱", title: "Responsive Design", desc: "Pixel-perfect designs optimized for every screen size." },
    { icon: "🖼️", title: "Graphic Design", desc: "Marketing collateral, social media assets, and illustrations." },
  ],
};

export const PORTFOLIO = {
  hero: {
    category: "Web Design",
    title: "Smart City & Urban AdTech",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80",
    summary:
      "The Challenge: Outdated urban infrastructure and static, non-engaging public communication. Our Solution: We integrate IoT sensors, Edge Computing, and Programmatic Ad-Tech to turn city streets into intelligent data hubs. The Result: Real-time, reactive advertising networks like Street-Smart that increase engagement and provide sustainable revenue for urban developers.",
  },
  projects: [
    { title: "Street-Smart Digital Ecosystem", desc: "Transforming Urban Spaces into Intelligent Advertising Networks", tag: "#webdesign", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80" },
    { title: "FinTech Payment Gateway", desc: "Secure, real-time payment processing for global transactions.", tag: "#fintech", image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&q=80" },
    { title: "HealthCare AI Platform", desc: "AI-driven diagnostics and patient management system.", tag: "#healthtech", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80" },
    { title: "E-Commerce Marketplace", desc: "Scalable multi-vendor marketplace with real-time analytics.", tag: "#ecommerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80" },
  ],
};

export const TESTIMONIALS = [
  { name: "Daniel Reyes", role: "Useful", text: "They completely transformed the user flow. Bounce rates dropped by half after the redesign." },
  { name: "Daniel Reyes", role: "Useful", text: "They completely transformed the user flow. Bounce rates dropped by half after the redesign." },
  { name: "Daniel Reyes", role: "Useful", text: "They completely transformed the user flow. Bounce rates dropped by half after the redesign." },
  { name: "Daniel Reyes", role: "Useful", text: "They completely transformed the user flow. Bounce rates dropped by half after the redesign." },
  { name: "Daniel Reyes", role: "Useful", text: "They completely transformed the user flow. Bounce rates dropped by half after the redesign." },
];

export const CONTACT = {
  label: "Get In Touch",
  heading: ["Let's Get to Work On", "Your Next Big Idea"],
  projectTypes: [
    "Web Development", "Mobile App", "UI/UX Design", "Cloud Infrastructure",
    "AI & Data", "Cybersecurity", "Digital Transformation", "Other",
  ],
};

export const FOOTER_DATA = {
  email: "ramesh@risingsunglobal.tech",
  cta: "Let's build something",
  ctaDesc: "If you would like to know more about our services, we'd love to hear from you!",
  links: ["About Us", "Services", "Portfolios", "Solutions", "Contact Us", "Terms & Conditions"],
  legal: ["Privacy Policy", "Cookie Policy", "Legal"],
  socials: ["in", "𝕏", "▶", "✉"],
};
