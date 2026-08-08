

export type TimelineEvent = {
  id:string;
  year: string;
  title: string;
  description:string;
};

export type SocialLink = {
  url: string;
  active: boolean;
};

export type ContactInfo = {
  companyName: string;
  companyNumber: string;
  registeredAddress: {
    street: string;
    district: string;
    city: string;
    country: string;
    postcode: string;
    full: string;
  };
  email: string;
  phone: string;
  linkedin: SocialLink;
  facebook: SocialLink;
  instagram: SocialLink;
  whatsapp: SocialLink;
  x: SocialLink;
  threads: SocialLink;
};


export const privacyPolicy = `Welcome to Depth X. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.\n\nInformation We Collect\nWe may collect information about you in a variety of ways. The information we may collect on the Site includes:\n- Personal Data: Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, hometown, and interests, that you voluntarily give to us when you register with the Site or when you choose to participate in various activities related to the Site.\n- Derivative Data: Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.\n\nUse of Your Information\nHaving accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:\n- Create and manage your account.\n- Email you regarding your account or order.\n- Enable user-to-user communications.\n- Fulfill and manage purchases, orders, payments, and other transactions related to the Site.\n\nContact Us\nIf you have questions or comments about this Privacy Policy, please contact us at: office@depthx.co.uk`;

export const contactInfo: ContactInfo = {
  companyName: "DEPTH X LTD.",
  companyNumber: "16162223",
  registeredAddress: {
    street: "71-75 Shelton Street",
    district: "Covent Garden",
    city: "London",
    country: "England",
    postcode: "WC2H 9JQ",
    full: "71-75 Shelton Street, London, Covent Garden, London, England, WC2H 9JQ"
  },
  email: "office@depthx.co.uk",
  phone: "+44 (0) 20 7946 0912",
  linkedin: { url: "https://www.linkedin.com/company/depth-x", active: true },
  facebook: { url: "", active: false },
  instagram: { url: "", active: false },
  whatsapp: { url: "", active: false },
  x: { url: "https://x.com/depthx_labs", active: true },
  threads: { url: "", active: false },
};

export const timeline: TimelineEvent[] = [
  {
    id: "timeline-event-1",
    year: "2018",
    title: "Inception",
    description: "Depth X was founded with a mission to bridge the gap between theoretical science and applied technology."
  },
  {
    id: "timeline-event-2",
    year: "2020",
    title: "First Patent Filed",
    description: "Filed our first patent for a revolutionary bio-integrated material, laying the groundwork for Project Gaia."
  },
  {
    id: "timeline-event-3",
    year: "2021",
    title: "Project Atlantis Launch",
    description: "Successfully deployed the first prototype of our autonomous deep-sea research drone."
  },
  {
    id: "timeline-event-4",
    year: "2023",
    title: "Helios Efficiency Breakthrough",
    description: "Achieved a world-record 45% efficiency with our new photovoltaic cell design under lab conditions."
  },
  {
    id: "timeline-event-5",
    year: "2024",
    title: "Global Expansion",
    description: "Opened our first international research hub to foster global collaboration."
  }
];

export const aboutSections = [
    {
      title: "About Depth X",
      content: "A Research-First Company Built on Scientific Depth. Depth X was founded with a clear objective: to operate as a research-driven entity where scientific inquiry precedes product development, and where innovation is grounded in validated knowledge rather than short-term trends. The company was established to address a growing gap between theoretical research and real-world implementation in emerging technological systems."
    },
    {
      title: "Our Vision",
      content: "We envision a future where advanced systems seamlessly integrate physical environments, human behavior, and intelligent decision-making. Depth X exists to explore, formalize, and validate this integration through: Rigorous research, Experimental development, and Protected innovation pathways. Our vision is not to replicate existing technologies, but to define new scientific and applied frameworks that enable them."
    },
    {
      title: "Our Research Philosophy",
      content: "At the core of Depth X lies a simple principle: Science comes first. We approach innovation through: Conceptual modeling, Hypothesis-driven experimentation, and Measurable validation in real-world contexts. Only after scientific grounding do we transition toward applied engineering, intellectual property protection, and eventual commercialization through focused spin-off entities."
    },
    {
        title: "Bridging Theory and Reality",
        content: "Modern technological challenges increasingly exist at the intersection of: Physical systems, Digital intelligence, and Human interaction. Depth X specializes in researching and developing systems that operate within this intersection, where complexity, uncertainty, and real-time dynamics demand new approaches beyond conventional design models."
    },
    {
        title: "Independence and Integrity",
        content: "Depth X operates as an independent research organization. This independence allows us to: Pursue long-term research objectives, Maintain scientific integrity, Avoid premature commercialization pressures, and Engage in selective, high-impact collaborations."
    },
    {
        title: "From Research to Impact",
        content: "Our work follows a structured and disciplined trajectory: Scientific Exploration → Experimental Systems → Intellectual Property → Applied Impact. This approach ensures that every applied outcome is rooted in validated research and contributes to a coherent and defensible innovation ecosystem."
    },
    {
        title: "Why Depth X",
        content: "Depth X was created for those who understand that lasting innovation is not the result of surface-level solutions, but of sustained exploration beneath them. We focus on depth — because depth endures."
    }
]

    