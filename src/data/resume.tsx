import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Ritesh Hiremath",
  initials: "RH",
  url: "https://riteshhiremath.com",
  location: "Melbourne, Australia",
  locationLink: "https://www.google.com/maps/place/melbourne",
  description:
    "I'm a software developer in Melbourne. I build apps and AI products, and I like getting them out fast.",
  summary:
    "I work at [Sweethawk](https://sweethawk.com), a B2B SaaS company that makes apps for Zendesk. I've also built and shipped 9 products of my own, doing everything from the idea and design to the launch. I love building with AI, and I'm happiest when a deadline is close. That's how I've won **5+ international hackathons**.",
  // Previous hero copy, used by the "classic" landing layout (see LAYOUT in src/app/page.tsx)
  classic: {
    description:
      "24 y/o software developer based in Melbourne. I build SaaS products, AI agents & apps.",
    summary:
      "I'm a software developer at [Sweethawk](https://sweethawk.com), where I build and scale SaaS apps for Zendesk with Ruby on Rails and PostgreSQL. On the side I ship AI agents and side projects through [MagicLabs](https://www.magiclabs.studio). I've won **5+ international hackathons** and love turning ideas into products that people actually use.",
  },
  avatarUrl: "/ritesh-6.jpg",
  skills: [
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Python",
    "Langchain",
    "AI Automation",
    "RAG",
    "Ruby on Rails",
    "Postgres",
    "Docker",
    "C++",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "riteshhiremath6@gmail.com",
    tel: "+91 9663946352",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Ritesh2351235",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ritesh-hiremath-692904222/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ritesh_hiremath",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@riteshhiremath5330",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Sweethawk",
      href: "https://sweethawk.com/",
      badges: [],
      location: "Melbourne",
      title: "Software Developer",
      logoUrl: "/sweethawk.png",
      start: "Nov 2025",
      end: "Present",
      description:
        "I'm building our new Zendesk product, called Workflows. It's a visual builder with approvals that automates processes like change management, employee onboarding and asset requests. I work directly with our product manager from idea to launch, including the in-app campaigns that announce new features. I work across the full stack in Ruby on Rails and PostgreSQL, and I use AI every day.",
    },
    {
      company: "MagicLabs",
      href: "https://www.magiclabs.studio/",
      badges: [],
      location: "Remote",
      title: "Co-Founder",
      logoUrl: "/magiclabs.png",
      start: "August 2025",
      end: "Dec 2025",
      description:
        "I co-founded MagicLabs. We built MVPs and AI agents, and helped founders grow their startups.",
    },
    {
      company: "Desapex",
      href: "https://www.desapex.com/",
      badges: [],
      location: "Remote",
      title: "Digital Engineer Intern",
      logoUrl: "/desapex.jpg",
      start: "Jan 2025",
      end: "May 2025",
      description:
        "I built a system that tracks progress on construction sites. It turns 360-degree site scans into point clouds using Instant-NGP and photogrammetry, and I used Open3D and PointNet to segment them so progress gets tracked automatically. I also worked on a digital twin that shows what's happening on site in real time.",
    }
  ],
  education: [
    {
      school: "RMIT University",
      href: "https://www.rmit.edu.au/",
      degree: "Master of Information Technology",
      logoUrl: "/rmit.png",
      start: "2025",
      end: "Present",
    },
    {
      school: "Kle Technological University",
      href: "https://www.kletech.ac.in/",
      degree: "Bachelor of Science in Computer Science",
      logoUrl: "/kletech.png",
      start: "2021",
      end: "2025",
    },
  ],
  // Live on the App Store: the cards under "Shipped & in use"
  apps: [
    {
      name: "Tagaway",
      subtitle: "Travel packing list for iPhone",
      icon: "/projects/tagaway/icon.png",
      description:
        "Tell it where you're going and it makes a packing list for everyone coming, based on the weather, your bag and what you'll be doing. It also plans your days, keeps your bookings together and puts every trip on a 3D globe.",
      technologies: ["SwiftUI", "MapKit", "WeatherKit", "WidgetKit", "Live Activities", "RevenueCat"],
      links: [
        { label: "App Store", href: "https://apps.apple.com/us/app/tagaway-travel-packing-list/id6842779549" },
        { label: "Website", href: "https://tagaway.app/" },
      ],
      screens: [
        { src: "/projects/tagaway/screen-1.jpg", alt: "Tagaway home screen: a 3D globe with trips pinned on it" },
        { src: "/projects/tagaway/screen-2.jpg", alt: "Packing list with a tab for each traveller" },
        { src: "/projects/tagaway/screen-3.jpg", alt: "Day-by-day itinerary with a flight, places and the weather" },
        { src: "/projects/tagaway/screen-4.jpg", alt: "Travel stats: countries, distance and days away" },
      ],
    },
    {
      name: "GeoInsight",
      subtitle: "Geopolitics on a 3D globe",
      icon: "/projects/geoinsight/icon.png",
      description:
        "Spin the globe and tap any country to see what's behind the news. You can turn on layers for oil routes, conflicts and military bases, compare up to three countries, and ask follow-up questions in a chat.",
      technologies: ["React Native", "OpenAI", "PostgreSQL", "Clerk Auth", "RevenueCat"],
      links: [{ label: "App Store", href: "https://apps.apple.com/us/app/geoinsight-geopolitics/id6757919941" }],
      screens: [
        { src: "/projects/geoinsight/app-globe.jpg", alt: "GeoInsight home screen: a 3D globe linking countries" },
        { src: "/projects/geoinsight/app-layers.jpg", alt: "Oil routes and chokepoints drawn on the globe" },
        { src: "/projects/geoinsight/app-analysis.jpg", alt: "Written analysis of how three countries relate" },
        { src: "/projects/geoinsight/app-chat.jpg", alt: "Chat answering a follow-up question about two countries" },
      ],
    },
  ],
  projects: [
    {
      title: "GeoInsight",
      href: "https://apps.apple.com/us/app/geoinsight-geopolitics/id6757919941",
      dates: "January 2026 - Present",
      active: true,
      description:
        "An iOS app I made for exploring geopolitics. You can spin a 3D globe, open any of 200+ countries, and see conflicts, military bases, oil routes and more, with AI to explain it.",
      technologies: [
        "React Native",
        "OpenAI",
        "PostgreSQL",
        "RevenueCat",
        "Clerk Auth",
        "React Globe",
        "App Store",
      ],
      links: [
        {
          type: "App Store",
          href: "https://apps.apple.com/us/app/geoinsight-geopolitics/id6757919941",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/geoinsight.png",
      video: "",
      tagline: "Geopolitics on a living 3D globe.",
      highlights: [
        "Explore 200+ countries on an interactive 3D globe",
        "AI-powered insights for every country",
        "Conflict layers, military bases and oil routes on the map",
        "Shipped on the App Store with subscriptions via RevenueCat",
      ],
      gallery: ["/projects/geoinsight/screen-1.jpg", "/projects/geoinsight/screen-2.jpg", "/projects/geoinsight/screen-3.jpg", "/projects/geoinsight/screen-4.jpg", "/projects/geoinsight/screen-5.jpg"],
      // App Store screenshots are portrait phone screens
      galleryKind: "phone",
      icon: "/projects/geoinsight/icon.png",
    },
    {
      title: "MagicLabs",
      href: "https://www.magiclabs.studio/",
      dates: "August 2025",
      active: false,
      description: "A platform I co-founded to help founders grow their startups.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "OpenAI",
        "LemonSqueezy",
        "Vercel",
        "Supabase",
        "Vercel",
        "Shadcn UI",
      ],
      links: [
      ],
      image:"",
      video: "https://github.com/user-attachments/assets/5d1671c6-8c81-4c41-950e-ef6b1f50e6db",
      gallery: ["/projects/magiclabs/shot-1.jpg", "/projects/magiclabs/shot-2.jpg", "/projects/magiclabs/shot-3.jpg", "/projects/magiclabs/shot-4.jpg"],
    },
    {
      title: "FoundersKit",
      href: "https://founderskit.in",
      dates: "July 2025",
      active: false,
      description: "I co-founded this one too, also to help founders grow their startups.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "GeminiAI",
        "Octokit",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://founderskit.in",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Article",
          href: "https://dev.to/ritesh_hiremath_eb6abb681/most-ai-no-code-tools-build-demos-i-built-founderskit-to-build-startups-2nkh",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image:"",
      video: "https://github.com/user-attachments/assets/f0e04d96-7b6d-41ba-b706-16a108d55318",
      gallery: ["/projects/founderskit/shot-1.jpg", "/projects/founderskit/shot-2.jpg", "/projects/founderskit/shot-3.jpg"],
    },
    {
      title: "Gitonboard",
      href: "https://gitonboard.com",
      dates: "January 2025",
      active: false,
      description:
        "I built this to help people get started with open source. Each GitHub repo or organization gets its own chatbot you can ask questions.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "GeminiAI",
        "Octokit",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ritesh2351235/gitOnboard",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://github.com/user-attachments/assets/814a7c27-32f7-4dde-8160-ed8a5bc8616b",
      gallery: ["/projects/gitonboard/shot-1.jpg", "/projects/gitonboard/shot-2.jpg", "/projects/gitonboard/shot-3.jpg"],
    },
    {
      title: "FluentAI",
      href: "https://fluentai-coral.vercel.app/",
      dates: "Jan 2025 - February 2025",
      active: false,
      description:
        "An app for getting better at spoken English. You read something aloud and it scores your pronunciation using AssemblyAI.",
      technologies: [
        "React.js",
        "Typescript",
        "AssemblyAI",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ritesh2351235/Fluentai",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Article",
          href: "https://dev.to/ritesh_hiremath_eb6abb681/fluentai-your-all-in-one-solution-for-mastering-english-communication-32b3",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "https://github.com/user-attachments/assets/78458f65-b8e3-4289-b195-98e0c7dac7d5",
      gallery: ["/projects/fluentai/shot-1.jpg"],
    },
    {
      title: "JarvisAI",
      href: "https://screenpi.pe/",
      dates: "Feb 2025 - March 2025",
      active: false,
      description:
        "An assistant that watches your screen and talks to you. ScreenPipe reads the screen, OpenAI does the thinking and Deepgram handles the voice.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Screenpipe",
        "OpenAI",
        "Deepgram",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ritesh2351235/jarvisAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://github.com/user-attachments/assets/3308104b-28ad-4ed8-8e2c-e212bb1c2018",
      gallery: ["/projects/jarvisai/shot-1.jpg", "/projects/jarvisai/shot-2.jpg", "/projects/jarvisai/shot-3.jpg"],
    },
    {
      title: "NutritionAI",
      href: "https://nutrition-ai-bay.vercel.app/",
      dates: "November 2024 - December 2024",
      active: false,
      description:
        "Take a photo of your meal and it breaks down the nutrition, then suggests what to eat based on your goals. It runs on LLaVA and Mistral.",
      technologies: [
        "React.js",
        "Typescript",
        "VectorDB",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Ollama",
        "PgAI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ritesh2351235/nutrition-ai",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Article",
          href: "https://dev.to/ritesh_hiremath_eb6abb681/nutritionai-your-personal-ai-powered-nutrition-guide-for-smarter-eating-771",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://github.com/user-attachments/assets/16367358-9dd2-4ad1-a61c-437c487b6ffb",
      gallery: ["/projects/nutritionai/shot-1.jpg"],
    },
    {
      title: "Omira",
      href: "https://omira.vercel.app/",
      dates: "April 2025",
      active: false,
      description:
        "An AI mentor that gives you insights from your health and your conversations.",
      technologies: [
        "React.js",
        "Typescript",
        "Firebase",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Claude-MCP",
        "Omi",
        "OpenAI",
        "Amazon EC2",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Ritesh2351235/Omira",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://github.com/user-attachments/assets/c116933b-d810-4b2d-bbc8-011ef80e7cba",
      video: "",
      gallery: ["/projects/omira/shot-1.jpg"],
    },
  ],
  hackathons: [
    {
      title: "Nebius Visionary Hackathon",
      dates: "March 15th - 17th, 2025",
      location: "Online",
      description:
        "I built seeforme, an assistant for visually impaired people. It looks at live video and answers questions about what it sees.",
      image:
        "/nebuis.jpg",
      links: [
        {
          title: "Live demo",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://seeforme.vercel.app/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Ritesh2351235/seeforme",
        },
      ],
    },
    {
      title: "Omi Mentor Hackathon",
      dates: "March 2nd - 31st, 2025",
      location: "Online",
      description:
        "I built Omira, an AI mentor that gives you insights from your health and your conversations.",
      image:
        "/omi.webp",
      links: [
        {
          title: "Devfolio",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devfolio.co/projects/omira-aipowered-personal-mentor-f2e3",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Ritesh2351235/Omira",
        },
      ],
    },
    {
      title: "Screenpipe Hackathon",
      dates: "February 28th - March 4th, 2025",
      location: "Online",
      description:
        "I built JarvisAI, an assistant that watches your screen and helps you in real time.",
      icon: "public",
      image:
        "/screenpipe.png",
      links: [
        {
          title: "Screenpipe",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://screenpi.pe/",
        },
      ],
    },
    {
      title: "Agent.ai Challenge",
      dates: "January 15th - 26th, 2025",
      location: "Online",
      description:
        "I built FreedomFund, an AI agent that looks at your spending and finances, then gives you articles and recommendations that fit.",
      image:
        "/agentai.png",
      links: [
        {
          title: "FreedomFund",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://agent.ai/profile/freedomFund",
        },
      ],
    },
    {
      title: "AssemblyAI Challenge",
      dates: "November 13th - December 5th, 2024",
      location: "Online",
      description:
        "I built FluentAI, a web app that uses AssemblyAI to show how you're doing with a language and what to work on next, based on your goals.",
      image:
        "./assemblyai.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Ritesh2351235/Fluentai",
        },
      ],
    },
    {
      title: "The Open Source AI Challenge with pgai and Ollama",
      dates: "October 30th - November 10th, 2024",
      location: "Online",
      description:
        "I built NutritionAI, a web app that breaks down the nutrition in a photo of your meal and suggests what to eat based on your goals. It runs on LLaVA and Mistral.",
      image:
        "/timescalepgai.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Ritesh2351235/nutrition-ai",
        },
      ],
    },

  ],
  // "span" is the tile's width on a 6-column grid (each row adds up to 6); "position" sets the crop
  gallery: [
    { src: "/gallery/nz/coast-path.jpg", alt: "Looking out to sea from a coastal path in New Zealand", span: 4, position: "50% 75%" },
    { src: "/gallery/library.jpg", alt: "Looking up at the dome of the State Library in Melbourne", span: 2 },
    { src: "/gallery/nz/car.jpg", alt: "A white Audi parked on a black sand beach", span: 2 },
    { src: "/gallery/nz/cat.jpg", alt: "A grey and white cat lying in the sun", span: 2 },
    { src: "/gallery/nz/ritesh-cliffs.jpg", alt: "Me smiling above the cliffs on a hike in New Zealand", span: 2, position: "88% 50%" },
    { src: "/gallery/laptop.jpg", alt: "My laptop on a rooftop table with the city behind it", span: 2 },
    { src: "/gallery/nz/sheep.jpg", alt: "Sheep on a hill above a seaside town", span: 4 },
    { src: "/gallery/skydive.jpg", alt: "Me skydiving over the coast", span: 3 },
    { src: "/gallery/nz/cliffs.jpg", alt: "Green cliffs and surf along the New Zealand coast", span: 3 },
    { src: "/gallery/nz/auckland.jpg", alt: "Auckland's skyline across the harbour", span: 4 },
    { src: "/gallery/talk.jpg", alt: "A talk in a lecture theatre", span: 2 },
  ],
} as const;
