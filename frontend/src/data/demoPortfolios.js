const image = (id, width = 1100, height = 760) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=82`;

export const demoPortfolios = [
  {
    username:"aarav-mehta", name:"Aarav Mehta", profession:"Full Stack MERN Developer", location:"Ahmedabad, Gujarat, India",
    headline:"I build useful products for the web.", bio:"A passionate full-stack developer focused on building responsive, scalable, and user-friendly web applications with modern JavaScript. I enjoy turning an early idea into a polished product, from the first interface sketch to a reliable API.",
    profileImage:image("photo-1500648767791-00dcc994a43e",700,900), template:"fullstack-developer", demoStatus:true, demoLabel:"Fictional demonstration profile", contactInformation:{email:"aarav@example.com"},
    skills:["HTML","CSS","JavaScript","React.js","Node.js","Express.js","MongoDB","Git","REST APIs","Tailwind CSS"],
    education:[{degree:"Bachelor of Computer Applications",institution:"Demo University",year:"2022–2025"}],
    experience:[{role:"Independent Developer",company:"Personal and freelance projects",period:"2024 — Present",description:"Designed and built responsive web applications, REST APIs, and data-backed product experiences for illustrative client briefs."},{role:"Web Development Intern",company:"Sample Digital Studio",period:"2023 — 2024",description:"Contributed interface components, accessibility refinements, and QA fixes to supervised demo projects."}],
    certifications:["MongoDB Associate Developer — sample credential","Responsive Web Design — sample credential"],
    services:["MERN product development","Frontend implementation","API integration","Performance and accessibility improvements"],
    achievements:["4 portfolio-ready product concepts","Open-source learning projects","Illustrative profile content for product demonstration"],
    socialLinks:{website:"https://example.com/aarav",github:"https://github.com/example",linkedin:"https://linkedin.com"},
    projects:[
      {title:"ShopSphere",category:"Product engineering",description:"An illustrative MERN commerce concept with searchable product listings, a responsive cart, account flows, and a compact admin experience.",technologies:["React","Express","MongoDB","JWT"],projectImage:image("photo-1556742049-0cfed4f6a45d",1000,700),projectLink:"https://example.com/shopsphere",githubLink:"https://github.com/example"},
      {title:"TaskFlow",category:"Product engineering",description:"A task-management concept with team assignment, status transitions, dashboard summaries, and a keyboard-friendly interface.",technologies:["React","Node.js","REST API"],projectImage:image("photo-1552664730-d307ca884978",1000,700),projectLink:"https://example.com/taskflow"},
      {title:"FoodExpress",category:"Product engineering",description:"A responsive food-ordering experience exploring restaurant discovery, menu browsing, and order-state communication.",technologies:["React","Express","MongoDB"],projectImage:image("photo-1504674900247-0877df9cc836",1000,700),projectLink:"https://example.com/foodexpress"},
      {title:"LearnHub",category:"Product engineering",description:"A learning dashboard concept for course discovery, lesson progress, and a clear student learning path.",technologies:["React","Node.js","MongoDB"],projectImage:image("photo-1522202176988-66273c2fd55f",1000,700),projectLink:"https://example.com/learnhub"}
    ]
  },
  {
    username:"kiara-shah", name:"Kiara Shah", profession:"UI/UX Designer and Visual Creative", location:"Mumbai, Maharashtra, India",
    headline:"Digital experiences, made more human.", bio:"A creative designer passionate about intuitive digital experiences, elegant interfaces, and strong visual identities. My process balances research, clear systems, and expressive craft to make products feel effortless.",
    profileImage:image("photo-1534528741775-53994a69daeb",700,900), template:"creative-designer", demoStatus:true, demoLabel:"Fictional demonstration profile", contactInformation:{email:"kiara@example.com"},
    skills:["Figma","Adobe Photoshop","Adobe Illustrator","Wireframing","Prototyping","Design Systems","User Research","UX Strategy","Responsive Design","Visual Branding"],
    education:[{degree:"Bachelor of Design",institution:"Demo Design Institute",year:"2021–2025"}],
    experience:[{role:"Independent Product Designer",company:"Illustrative design practice",period:"2023 — Present",description:"Developed concept interfaces, product flows, design systems, and visual identities for fictional product briefs."},{role:"Design Assistant",company:"Demo Creative Lab",period:"2022 — 2023",description:"Supported research synthesis, wireframes, presentation decks, and production-ready component libraries."}],
    certifications:["Foundations of User Experience — sample credential","Design Systems Essentials — sample credential"],
    services:["Product and UX design","Design systems","Brand identity","Interactive prototypes"],
    achievements:["Four end-to-end concept case studies","Reusable multi-platform design system","Illustrative portfolio work; no real client endorsements"],
    socialLinks:{website:"https://example.com/kiara",linkedin:"https://linkedin.com",instagram:"https://instagram.com"},
    projects:[
      {title:"TravelGo",category:"Mobile product",description:"A travel-booking app concept focused on confident trip planning, readable itinerary details, and a low-friction booking journey.",technologies:["Figma","UX Research","Prototyping"],projectImage:image("photo-1488646953014-85cb44e25828",1000,700),projectLink:"https://example.com/travelgo"},
      {title:"FinTrack",category:"Dashboard design",description:"A personal-finance dashboard concept that turns spending patterns into approachable, actionable summaries.",technologies:["Figma","Design Systems","Data UX"],projectImage:image("photo-1551288049-bebda4e38f71",1000,700),projectLink:"https://example.com/fintrack"},
      {title:"Bloom",category:"Brand identity",description:"A friendly visual identity and e-commerce direction for a fictional small-batch botanical care brand.",technologies:["Illustrator","Brand Strategy","Art Direction"],projectImage:image("photo-1490750967868-88aa4486c946",1000,700),projectLink:"https://example.com/bloom"},
      {title:"HealthMate",category:"Healthcare UX",description:"A mobile health companion concept with accessible appointment, medication, and care-plan interactions.",technologies:["Figma","Accessibility","Mobile UX"],projectImage:image("photo-1576091160399-112ba8d25d1d",1000,700),projectLink:"https://example.com/healthmate"}
    ]
  },
  {
    username:"riya-patel", name:"Riya Patel", profession:"Digital Marketing and SEO Specialist", location:"Ahmedabad, Gujarat, India",
    headline:"Clear strategy. Better signals. Steady growth.", bio:"A digital marketing professional interested in helping brands improve their online presence through content strategy, search optimization, and thoughtful measurement. This demonstration portfolio uses illustrative projects and sample metrics only.",
    profileImage:image("photo-1544005313-94ddf0286df2",700,900), template:"digital-marketing", demoStatus:true, demoLabel:"Fictional profile · sample metrics are illustrative", contactInformation:{email:"riya@example.com"},
    skills:["SEO","Social Media Marketing","Google Analytics","Content Strategy","Email Marketing","Keyword Research","Campaign Planning","Social Media Management","Performance Reporting"],
    education:[{degree:"Bachelor of Business Administration",institution:"Demo University",year:"2021–2024"}],
    experience:[{role:"Independent Marketing Strategist",company:"Fictional campaign briefs",period:"2023 — Present",description:"Created sample campaign plans, keyword maps, content calendars, and performance reporting concepts for portfolio demonstration."},{role:"Marketing Coordinator",company:"Sample Brand Studio",period:"2022 — 2023",description:"Prepared supervised content calendars, social copy, and illustrative channel reports."}],
    certifications:["Search Marketing Foundations — sample credential","Analytics Reporting Basics — sample credential"],
    services:["SEO audits and keyword plans","Content strategy","Social campaign planning","Analytics dashboards"],
    achievements:["Sample campaign reporting framework","Illustrative content strategy case studies","Metrics shown are demonstration data, not verified outcomes"],
    socialLinks:{website:"https://example.com/riya",linkedin:"https://linkedin.com"},
    projects:[
      {title:"BrandBoost",category:"Social campaign",description:"A fictional launch campaign with audience segments, a short-form content calendar, creative directions, and a sample measurement plan.",technologies:["Campaign planning","Social","Reporting"],projectImage:image("photo-1552664730-d307ca884978",1000,700),sampleMetrics:[{label:"Illustrative reach",value:"42K"},{label:"Sample engagement",value:"4.8%"}]},
      {title:"RankUp",category:"SEO case study",description:"A demonstration SEO strategy connecting search intent, a technical checklist, and an editorial roadmap for a fictional service business.",technologies:["SEO","Keyword research","Content"],projectImage:image("photo-1460925895917-afdab827c52f",1000,700),sampleMetrics:[{label:"Sample pages mapped",value:"18"},{label:"Illustrative topics",value:"36"}]},
      {title:"MarketFlow",category:"Content strategy",description:"A content marketing plan with topic clusters, channel roles, and a reusable editorial workflow for an imaginary productivity brand.",technologies:["Content strategy","Email","Planning"],projectImage:image("photo-1455390582262-044cdead277a",1000,700),sampleMetrics:[{label:"Sample content pieces",value:"24"},{label:"Planning horizon",value:"90 days"}]},
      {title:"GrowthLab",category:"Campaign dashboard",description:"A reporting dashboard concept for bringing channel performance, campaign notes, and next-step recommendations together.",technologies:["Analytics","Dashboard","Reporting"],projectImage:image("photo-1551288049-bebda4e38f71",1000,700),sampleMetrics:[{label:"Sample channels",value:"5"},{label:"Reporting cadence",value:"Weekly"}]}
    ]
  },
  {
    username:"ananya-desai", name:"Ananya Desai", profession:"Photographer and Visual Storyteller", location:"Pune, Maharashtra, India",
    headline:"Finding the feeling inside the frame.", bio:"A visual storyteller drawn to meaningful portraits, thoughtful product imagery, and the quiet details of everyday life. This fictional portfolio is a visual example for FreelanceFolio demonstrations.",
    profileImage:image("photo-1531123897727-8f129e1688ce",700,900), template:"photography", demoStatus:true, demoLabel:"Fictional demonstration profile", contactInformation:{email:"ananya@example.com"},
    skills:["Portrait Photography","Product Photography","Lightroom","Photoshop","Photo Editing","Composition","Lighting","Visual Storytelling","Color Grading"],
    education:[{degree:"Bachelor of Fine Arts",institution:"Demo Institute",year:"2020–2024"}],
    experience:[{role:"Independent Photographer",company:"Personal and fictional assignments",period:"2022 — Present",description:"Developed portrait, product, fashion, and lifestyle image series as illustrative portfolio assignments."},{role:"Photography Assistant",company:"Sample Photo Studio",period:"2021 — 2022",description:"Assisted with lighting setup, image selection, and post-production practice for supervised studio exercises."}],
    certifications:["Studio Lighting Essentials — sample credential","Digital Image Workflow — sample credential"],
    services:["Portrait sessions","Product photography","Lifestyle editorials","Image curation and color grading"],
    achievements:["Four curated visual series","Studio and natural-light practice","All profile and project details are fictional demo content"],
    socialLinks:{website:"https://example.com/ananya",instagram:"https://instagram.com"},
    projects:[
      {title:"Quiet Portraits",category:"Portrait",description:"A warm portrait series exploring natural window light, quiet gestures, and honest expressions.",technologies:["Portrait","Natural light","Editorial"],projectImage:image("photo-1534528741775-53994a69daeb",1200,900)},
      {title:"Form & Field",category:"Product",description:"A product still-life study using tactile materials, soft shadows, and a restrained color palette.",technologies:["Product","Studio light","Still life"],projectImage:image("photo-1490312278390-ab64016e0aa9",1200,900)},
      {title:"After Hours",category:"Fashion",description:"A fictional fashion editorial focused on movement, texture, and expressive city light.",technologies:["Fashion","Editorial","Color grade"],projectImage:image("photo-1539109136881-3be0616acf4b",1200,900)},
      {title:"Sunday Stories",category:"Lifestyle",description:"A lifestyle series celebrating small rituals, familiar places, and the color of an unhurried afternoon.",technologies:["Lifestyle","Storytelling","On location"],projectImage:image("photo-1490730141103-6cac27aaab94",1200,900)}
    ]
  }
];

export const findDemoPortfolio = (username) => demoPortfolios.find((portfolio) => portfolio.username === username);
