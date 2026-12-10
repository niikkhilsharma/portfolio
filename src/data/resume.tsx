import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Mongodb } from "@/components/ui/svgs/mongodb";
import { Nodejs } from "@/components/ui/svgs/nodejs";
// import { Python } from "@/components/ui/svgs/python";
// import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Aws } from "@/components/ui/svgs/aws";
import { Java } from "@/components/ui/svgs/java";
import { Rabbitmq } from "@/components/ui/svgs/rabbitmq";
import { Kafka } from "@/components/ui/svgs/kafka";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
// import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Nikhil Sharma",
  initials: "NS",
  url: "https://itsnikhil.in",
  location: "Bengaluru, India",
  locationLink: "https://www.google.com/maps/place/Bengaluru,+Karnataka,+India",
  description:
    "Frontend Software Engineer specializing in React.js, Next.js, TypeScript, AI-powered platforms, and developer tools — building scalable frontend systems and fast, polished user interfaces.",
  summary: `Hi, I’m Nikhil Sharma, a Frontend Software Engineer focused on building scalable React.js, Next.js, and TypeScript applications for AI-powered products, SaaS platforms, and developer tools.\n\nAt [Scout7 AI](https://scout7.ai/), I built a multi-tenant Next.js architecture that reduced infrastructure costs by 60%, along with a 57-component internal CLI-based React component library that reduced development cycles by 40%.\n\nAt [BigOHealth](https://bigohealth.com/), I migrated the entire Next.js codebase from App Router to Pages Router — handling architecture decisions, implementation, and delivery within one month for a healthcare platform now used by 80,000+ patients.\n\nI’m also an open-source contributor to [Meta’s Lexical.js](https://github.com/facebook/lexical/pull/7880) and built [chat-docs-library](https://github.com/niikkhilsharma/chat-docs-library), a RAG-based AI PDF chat app using LangChain, MongoDB, and the OpenAI API.\n\nMy work sits at the intersection of frontend engineering, AI product development, performance optimization, and user experience — making interfaces fast, scalable, and effortless to use.`,
  avatarUrl: "/me.jpeg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "JavaScript", icon: Javascript },
    { name: "Node.js", icon: Nodejs },
    { name: "MongoDB", icon: Mongodb },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "AWS", icon: Aws },
    { name: "Java", icon: Java },
    { name: "RabbitMQ", icon: Rabbitmq },
    { name: "Kafka", icon: Kafka },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    // { name: 'C++', icon: Csharp },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "niikkhilsharma@gmail.com",
    tel: "+91-8504920637",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/niikkhilsharma",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/niikkhilsharma",
        icon: Icons.linkedin,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/resume.pdf",
        icon: Icons.resume,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/nikhil_dmg",
        icon: Icons.x,
        navbar: false,
      },
      // Youtube: {
      // 	name: 'Youtube',
      // 	url: 'https://dub.sh/dillion-youtube',
      // 	icon: Icons.youtube,
      // 	navbar: true,
      // },
      email: {
        name: "Send Email",
        url: "mailto:niikkhilsharma@gmail.com?subject=Hello&body=Hi%20Nikhil,",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Scout7 AI",
      href: "https://scout7.ai/",
      badges: [],
      location: "Hyderabad, India",
      title: "Frontend Software Engineer",
      logoUrl: "/assets/company-logo/scout7-ai.avif",
      start: "Dec 2025",
      end: "Present",
      description: [
        "Attained 60% infrastructure cost reduction by building multitenant architecture in Next.js that enabled independent, industry-specific website routing via subdomain for several industries such as skincare.scout7.ai and fashion.scout7.ai from a single codebase, preventing industry-specific website deployment.",
        "Optimized the React.js architecture by implementing advanced state management and code-splitting patterns, reducing Time-to-Interactive (TTI) and driving a 40% increase in user engagement through a more responsive UI.",
        "Accelerated development time by 40% and achieved UI-UX consistency across all sub-module applications in a micro-frontend environment by building an internal component library with 57+ reusable React components and CLI-based installation.",
      ],
    },
    {
      company: "Neura Sync",
      href: "https://neurasynctech.com/",
      badges: [],
      location: "Hyderabad, India",
      title: "Frontend Developer",
      logoUrl: "/assets/company-logo/neura-sync.png",
      start: "Dec 2024",
      end: "Aug 2025",
      description: [
        "Built a production-ready rich text editor with React, TypeScript, Lexical.js and Node.js, with custom nodes and automated HTML-to-PDF export for multi-section business documents.",
        "Finalized the tech stack for a new web application and built it end to end with Next.js, TypeScript, Tailwind CSS, Node.js, Express.js and PostgreSQL, then deployed it on AWS EC2 with domain routing through Route 53.",
      ],
    },
    {
      company: "Amrutam",
      badges: [],
      href: "https://shopify.com",
      location: "Gwalior, India",
      title: "Frontend Developer Intern",
      logoUrl: "/assets/company-logo/amrutam.avif",
      start: "Nov 2023",
      end: "May 2024",
      description: [
        "Improved appointment booking conversion rate by 5% by identifying user drop-off on the booking appointment page using Microsoft Clarity, caused by a confusing 24-hour time selection calendar, and resolving it with a redesigned 12-hour calendar flow.",
        "Single-handedly rebuilt the entire landing page for Amrutam’s global website, amrutam.global, from Figma and lifted Lighthouse performance from 30% to 80%.",
      ],
    },
  ],
  education: [
    {
      school: "Rajasthan Technical University",
      href: "https://rtu.ac.in/",
      degree: "Bachelor of Technology in Computer Science",
      logoUrl: "/assets/education-logo/rtu.png",
      start: "2021",
      end: "2025",
    },
    {
      school: "Sophia Senior Secondary School",
      href: "https://sophiaschool.com/",
      degree: "Class 12 - Senior Secondary Education",
      logoUrl: "/assets/education-logo/sophia.png",
      start: "2019",
      end: "2021",
    },
    {
      school: "Army Public School Kota",
      href: "https://apskota.com/",
      degree: "Class 10 - Secondary Education",
      logoUrl: "/assets/education-logo/aps-kota.png",
      start: "2011",
      end: "2019",
    },
  ],
  projects: [
    // {
    // 	title: 'Magic UI',
    // 	href: 'https://magicui.design',
    // 	dates: 'June 2023 - Present',
    // 	active: true,
    // 	description: 'Designed, developed and sold animated UI components for developers.',
    // 	technologies: ['Next.js', 'Typescript', 'PostgreSQL', 'Prisma', 'TailwindCSS', 'Stripe', 'Shadcn UI', 'Magic UI'],
    // 	links: [
    // 		{
    // 			type: 'Website',
    // 			href: 'https://magicui.design',
    // 			icon: <Icons.globe className="size-3" />,
    // 		},
    // 		{
    // 			type: 'Source',
    // 			href: 'https://github.com/magicuidesign/magicui',
    // 			icon: <Icons.github className="size-3" />,
    // 		},
    // 	],
    // 	image: '',
    // 	video: 'https://cdn.magicui.design/bento-grid.mp4',
    // },
    // {
    // 	title: 'llm.report',
    // 	href: 'https://llm.report',
    // 	dates: 'April 2023 - September 2023',
    // 	active: true,
    // 	description:
    // 		'Developed an open-source logging and analytics platform for OpenAI: Log your ChatGPT API requests, analyze costs, and improve your prompts.',
    // 	technologies: [
    // 		'Next.js',
    // 		'Typescript',
    // 		'PostgreSQL',
    // 		'Prisma',
    // 		'TailwindCSS',
    // 		'Shadcn UI',
    // 		'Magic UI',
    // 		'Stripe',
    // 		'Cloudflare Workers',
    // 	],
    // 	links: [
    // 		{
    // 			type: 'Website',
    // 			href: 'https://llm.report',
    // 			icon: <Icons.globe className="size-3" />,
    // 		},
    // 		{
    // 			type: 'Source',
    // 			href: 'https://github.com/dillionverma/llm.report',
    // 			icon: <Icons.github className="size-3" />,
    // 		},
    // 	],
    // 	image: '',
    // 	video: 'https://cdn.llm.report/openai-demo.mp4',
    // },
    {
      title: "The Metagame: Gaming Landing Page",
      href: "https://metagame.itsnikhil.in/",
      dates: "November 2024 - December 2024",
      active: true,
      description:
        "A cinematic gaming landing page with scroll-driven GSAP animations — built to showcase fluid motion design and a visually rich metagame aesthetic.",
      technologies: ["React", "Vite", "JavaScript", "TailwindCSS", "GSAP"],
      links: [
        {
          type: "Website",
          href: "https://metagame.itsnikhil.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/niikkhilsharma/award-site-js",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/hls/metagame-video/master.m3u8",
    },
    {
      title: "Chat Docs Library: AI PDF Chat App",
      href: "http://chat.nikkhil.tech/",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "Built an AI-powered document chat app that lets users upload PDFs and have natural conversations with their docs. The project uses [LangChain](https://www.langchain.com/), [OpenAI](https://openai.com/), and a MongoDB-backed knowledge store to turn static technical documentation into an interactive learning experience.",
      technologies: [
        "Next.js 14",
        "JavaScript",
        "LangChain",
        "OpenAI",
        "MongoDB",
        "Prisma",
        "NextAuth",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [
        // {
        // 	type: 'Website',
        // 	href: 'http://chat.nikkhil.tech/',
        // 	icon: <Icons.globe className="size-3" />,
        // },
        {
          type: "Source",
          href: "https://github.com/niikkhilsharma/chat-docs-library",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/hls/chat-docs-library-video/master.m3u8",
    },
  ],
  hackathons: [
    {
      title: "Hack Western 5",
      dates: "November 23rd - 25th, 2018",
      location: "London, Ontario",
      description:
        "Developed a mobile application which delivered bedtime stories to children using augmented reality.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The North",
      dates: "September 14th - 16th, 2018",
      location: "Waterloo, Ontario",
      description:
        "Developed a mobile application which delivers university campus wide events in real time to all students.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "FirstNet Public Safety Hackathon",
      dates: "March 23rd - 24th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a mobile application which communcicates a victims medical data from inside an ambulance to doctors at hospital.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
    {
      title: "DeveloperWeek Hackathon",
      dates: "February 3rd - 4th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a web application which aggregates social media data regarding cryptocurrencies and predicts future prices.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/cryptotrends/cryptotrends",
        },
      ],
    },
    {
      title: "HackDavis",
      dates: "January 20th - 21st, 2018",
      location: "Davis, California",
      description:
        "Developed a mobile application which allocates a daily carbon emission allowance to users to move towards a sustainable environment.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/my6footprint",
        },
        {
          title: "ML",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/my6footprint-machine-learning",
        },
        {
          title: "iOS",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/CarbonWallet",
        },
        {
          title: "Server",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/wallet6-server",
        },
      ],
    },
    {
      title: "ETH Waterloo",
      dates: "October 13th - 15th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a blockchain application for doctors and pharmacists to perform trustless transactions and prevent overdosage in patients.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
      links: [
        {
          title: "Organization",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ethdocnet",
        },
      ],
    },
    {
      title: "Hack The North",
      dates: "September 15th - 17th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a virtual reality application allowing users to see themselves in third person.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Streamer Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/htn2017",
        },
        {
          title: "Client Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/RTSPClient",
        },
      ],
    },
    {
      title: "Hack The 6ix",
      dates: "August 26th - 27th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed an open platform for people shipping items to same place to combine shipping costs and save money.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ShareShip/ShareShip",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://share-ship.herokuapp.com/",
        },
      ],
    },
    {
      title: "Stupid Hack Toronto",
      dates: "July 23rd, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a chrome extension which tracks which facebook profiles you have visited and immediately texts your girlfriend if you visited another girls page.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nsagirlfriend/nsagirlfriend",
        },
      ],
    },
    {
      title: "Global AI Hackathon - Toronto",
      dates: "June 23rd - 25th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a python library which can be imported to any python game and change difficulty of the game based on real time emotion of player. Uses OpenCV and webcam for facial recognition, and a custom Machine Learning Model trained on a [Kaggle Emotion Dataset](https://www.kaggle.com/c/challenges-in-representation-learning-facial-expression-recognition-challenge/leaderboard) using [Tensorflow](https://www.tensorflow.org/Tensorflow) and [Keras](https://keras.io/). This project recieved 1st place prize at the Global AI Hackathon - Toronto and was also invited to demo at [NextAI Canada](https://www.nextcanada.com/next-ai).",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/TinySamosas/",
        },
      ],
    },
    {
      title: "McGill AI for Social Innovation Hackathon",
      dates: "June 17th - 18th, 2017",
      location: "Montreal, Quebec",
      description:
        "Developed realtime facial microexpression analyzer using AI",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
      links: [],
    },
    {
      title: "Open Source Circular Economy Days Hackathon",
      dates: "June 10th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/genecis",
        },
      ],
    },
    {
      title: "Make School's Student App Competition 2017",
      dates: "May 19th - 21st, 2017",
      location: "International",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Medium Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "HackMining",
      dates: "May 12th - 14th, 2017",
      location: "Toronto, Ontario",
      description: "Developed neural network to optimize a mining process",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
      links: [],
    },
    {
      title: "Waterloo Equithon",
      dates: "May 5th - 7th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "SpaceApps Waterloo",
      dates: "April 28th - 30th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/earthwatch",
        },
      ],
    },
    {
      title: "MHacks 9",
      dates: "March 24th - 26th, 2017",
      location: "Ann Arbor, Michigan",
      description:
        "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/threejs-planes",
        },
      ],
    },
    {
      title: "StartHacks I",
      dates: "March 4th - 5th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
      win: "1st Place Winner",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-ionic",
        },
        {
          title: "Source (Server)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-rails",
        },
      ],
    },
    {
      title: "QHacks II",
      dates: "February 3rd - 5th, 2017",
      location: "Kingston, Ontario",
      description:
        "Developed a mobile game which enables city-wide manhunt with random lobbies",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/human-huntr-react-native",
        },
        {
          title: "Source (API)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/human-huntr-rails",
        },
      ],
    },
    {
      title: "Terrible Hacks V",
      dates: "November 26th, 2016",
      location: "Waterloo, Ontario",
      description:
        "Developed a mock of Windows 11 with interesting notifications and functionality",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
        },
      ],
    },
    {
      title: "Portal Hackathon",
      dates: "October 29, 2016",
      location: "Kingston, Ontario",
      description:
        "Developed an internal widget for uploading assignments using Waterloo's portal app",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/UWPortalSDK/crowmark",
        },
      ],
    },
  ],
} as const;
