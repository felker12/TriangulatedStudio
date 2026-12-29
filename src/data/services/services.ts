export interface ServiceSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface ServiceDefinition {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: ServiceSection[];
  faqs: { question: string; answer: string }[];
  inquiryHref: string;
  inquiryLabel: string;
  projectSlugs: string[];
}

export const services: ServiceDefinition[] = [
  {
    slug: "web-development",
    title: "Website Design & Development",
    description:
      "Custom, responsive websites that help customers understand your business and get in touch.",
    intro:
      "A professional website gives your business a clear home online. Triangulated Studio designs and develops websites for small businesses in Crawfordsville, Montgomery County, west-central Indiana, and beyond, with a practical focus on services, useful information, and inquiries.",
    sections: [
      {
        title: "Built around the way your business works",
        paragraphs: [
          "From contractors and trades to professional services and other local businesses, the structure should make it easy to find what you offer. A service website, project gallery, or product catalog can give visitors the information they need before starting a conversation.",
        ],
        items: [
          "Custom layout and visual implementation",
          "Responsive pages for phones, tablets, and desktop screens",
          "Service pages, project galleries, and product catalogs",
          "Contact and inquiry forms",
          "Performance optimization and basic on-page search foundations",
          "Hosting coordination, deployment, and launch",
        ],
      },
      {
        title: "You do not need a finished design",
        paragraphs: [
          "There is no need to arrive with complete mockups or design drafts. The studio handles the layout and visual implementation while incorporating your preferences.",
          "Bring any existing logos, brand guidelines, photographs, business information, service descriptions, and websites you like. Basic content assistance is available. Appropriately licensed stock photography can be sourced when needed; any licensing costs and usage are agreed as part of scope.",
        ],
      },
      {
        title: "A manageable website after launch",
        paragraphs: [
          "Choose studio-managed updates, self-service content management for frequently changing material, or custom administration for more specialized requirements. The right approach depends on who will make updates and how often.",
          "Foundation, Business, and Custom Website packages offer starting points for scope. Content, functionality, integrations, and migration requirements determine the project quote.",
        ],
      },
      {
        title: "From discovery to launch",
        items: [
          "Discuss customers, goals, content, and functionality",
          "Agree the page structure, deliverables, and project estimate",
          "Review the design and development at defined milestones",
          "Check the website together, prepare launch, and discuss ongoing support",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you help organize the content?",
        answer:
          "Yes. Basic assistance with organizing supplied business information and service descriptions can be included in scope. Provide the facts, existing brand materials, and photographs you have; any additional content needs are discussed before work begins.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Self-service content management can be scoped for galleries, services, news, listings, and other regularly updated content. Studio-managed updates are another option for less frequent changes.",
      },
      {
        question: "What does a website cost?",
        answer:
          "Every project receives an individual quote based on the agreed requirements. Packages establish a starting scope, with optional additions and ongoing services discussed separately.",
      },
    ],
    inquiryHref: "/contact?type=quote",
    inquiryLabel: "Request a Free Quote",
    projectSlugs: [
      "quality-landscape-and-leisure",
      "southard-homes",
      "monarch-media",
    ],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    description:
      "Update an outdated website with clearer navigation, better mobile usability, and a more useful inquiry process.",
    intro:
      "If your website no longer reflects your business, a redesign starts by understanding what should stay and what needs to change. The goal is a clear, usable website that helps customers find the right information and contact you.",
    sections: [
      {
        title: "Recognize what is getting in the way",
        paragraphs: [
          "An outdated layout, difficult navigation, slow pages, or stale information can make a website harder to use. A review of the current site helps distinguish content problems from design or technical issues.",
        ],
        items: [
          "Existing website and content evaluation",
          "Page organization and navigation planning",
          "Responsive design and mobile usability",
          "Clear contact options and inquiry forms",
        ],
      },
      {
        title: "Plan the move carefully",
        paragraphs: [
          "Useful content and important existing URLs should be considered before rebuilding. Content migration, redirect planning, metadata, and launch checks are included where the project requires them.",
          "Requests to modify an existing third-party website are subject to a technical review. Support depends on its platform, access, condition, and requirements; a rebuild may sometimes be more practical.",
        ],
        items: [
          "Content review and agreed migration scope",
          "Preservation of important URLs where practical",
          "Redirect planning for changed pages",
          "Performance improvements and launch preparation",
        ],
      },
      {
        title: "Start with a review",
        paragraphs: [
          "A free high-level website review can identify obvious opportunities. For a deeper understanding before committing to a rebuild, a paid, fixed-scope assessment provides written findings and prioritized recommendations.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a redesign mean starting everything again?",
        answer:
          "Not necessarily. Useful content, brand assets, and existing site structure may be retained. The initial review determines what is worth keeping and which changes support the business goals.",
      },
      {
        question: "Can you work with my existing platform?",
        answer:
          "That depends on the technology, access, and condition of the website. Existing-site work is reviewed before scope is agreed so support is based on the actual system.",
      },
      {
        question: "Will existing search rankings be preserved?",
        answer:
          "Important URLs, useful content, and redirects are considered during migration planning. Search results can change after a rebuild, and rankings cannot be guaranteed.",
      },
    ],
    inquiryHref: "/contact?service=redesign",
    inquiryLabel: "Discuss Your Redesign",
    projectSlugs: ["quality-landscape-and-leisure", "southard-homes"],
  },
  {
    slug: "maintenance-hosting",
    title: "Website Maintenance & Hosting",
    description:
      "Scheduled website updates and hosting options that keep ongoing responsibilities clear after launch.",
    intro:
      "Launching a website is only the beginning. Optional maintenance and hosting services help your business plan for routine updates and technical responsibilities, with a scope that fits the website and the amount of help you need.",
    sections: [
      {
        title: "Hosting and maintenance are separate choices",
        paragraphs: [
          "Hosting provides the environment where your website runs. Managed hosting options can include deployment management, appropriate technical monitoring, and domain or DNS coordination where agreed. Requirements depend on the website architecture.",
          "You can keep client-managed hosting or discuss a combined hosting and maintenance arrangement. Hosting may be purchased separately or bundled; combined plans may provide cost savings. The exact responsibilities are agreed before service begins.",
        ],
      },
      {
        title: "Maintenance plans",
        paragraphs: [
          "Routine maintenance, content updates, and appropriate monitoring can be included in a maintenance agreement. The agreement defines the exact scope and how included time applies to the website.",
        ],
        items: [
          "Essential: 30 minutes of included monthly support",
          "Standard: one hour of included monthly support and periodic performance review",
          "Premium: three hours of included monthly support, monthly performance review, and monthly reporting where supported",
        ],
      },
      {
        title: "Clear limits and authorization",
        paragraphs: [
          "Support is scheduled. Unused included hours expire monthly. Additional work is billed at an agreed hourly rate and requires authorization before billable work begins.",
          "Major development work is quoted separately. Existing third-party websites require an initial technical review to establish whether the platform and requirements can be supported.",
          "Plan details, hosting arrangements, and ongoing costs are provided in a custom quote and agreement.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I purchase hosting without maintenance?",
        answer:
          "Yes. Hosting and maintenance are distinct optional services and can be discussed separately or combined. Client-managed hosting is also an option where suitable for the website.",
      },
      {
        question: "What happens if I need more than the included time?",
        answer:
          "Additional work requires your authorization and is billed at the agreed hourly rate. Larger features or redevelopment are quoted as separate projects. Unused included hours expire monthly.",
      },
      {
        question: "Do all routine tasks consume included support time?",
        answer:
          "The exact maintenance responsibilities and use of included time are defined in the maintenance agreement. They depend on the website and the selected scope.",
      },
      {
        question: "Can you maintain a website built by someone else?",
        answer:
          "An initial technical review is required. Availability depends on the technology, access, documentation, and support needs. Support is scheduled, without emergency or 24/7 coverage.",
      },
    ],
    inquiryHref: "/contact?service=maintenance",
    inquiryLabel: "Discuss Website Maintenance",
    projectSlugs: [],
  },
  {
    slug: "website-assessments",
    title: "Website Assessments & Optimization",
    description:
      "Understand what is holding your website back and choose practical improvements with a clear scope.",
    intro:
      "You may know your website needs attention without knowing whether it needs a few improvements or a complete redesign. A review or assessment provides a practical starting point before deciding what to change.",
    sections: [
      {
        title: "Free website review",
        paragraphs: [
          "A limited, high-level look at general mobile usability, visual presentation, basic navigation, and obvious opportunities for improvement. You receive approximately two or three practical recommendations and can request an optional project quote.",
          "This is a useful first conversation about an existing website. It does not include a detailed technical investigation or a design mockup.",
        ],
      },
      {
        title: "Detailed website assessment",
        paragraphs: [
          "A paid, fixed-scope assessment provides written findings and prioritized recommendations. Scope and cost are agreed before the work starts, with a potential implementation estimate for recommended changes.",
        ],
        items: [
          "Website structure and navigation",
          "Mobile usability and content presentation",
          "Performance analysis and technical SEO",
          "Accessibility review within the agreed scope",
          "Inquiry and conversion opportunities",
          "Prioritized improvements and written findings",
        ],
      },
      {
        title: "Make improvements in a useful order",
        paragraphs: [
          "Optimization work may address oversized images, slow pages, unclear navigation, missing metadata, or a difficult contact process. Findings help separate small corrections from changes that need a larger project.",
          "An assessment is advisory. It does not provide regulatory compliance guarantees, comprehensive accessibility certification, security auditing, or guaranteed search rankings.",
        ],
      },
    ],
    faqs: [
      {
        question: "How is a free review different from a detailed assessment?",
        answer:
          "The free review is a limited high-level look with approximately two or three recommendations. The paid assessment has an agreed scope and includes deeper analysis, written findings, and prioritized recommendations.",
      },
      {
        question: "Do I have to proceed with a redesign?",
        answer:
          "No. You can use the findings to consider your next steps. A project quote can be discussed if you want the studio to implement suitable improvements.",
      },
      {
        question: "Can you guarantee search rankings or certify accessibility?",
        answer:
          "No. Technical SEO and accessibility can be reviewed within the agreed scope, but an assessment is not a certification or a guarantee of rankings, compliance, or customer acquisition.",
      },
    ],
    inquiryHref: "/contact?type=review",
    inquiryLabel: "Request a Free Website Review",
    projectSlugs: [],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    description:
      "Purpose-built applications, integrations, and internal tools for business workflows that need more than a website.",
    intro:
      "When repetitive tasks or scattered information slow down your business, a focused application may help. Custom software is an additional studio capability, with requirements and feasibility reviewed before a solution is proposed.",
    sections: [
      {
        title: "Tools for day-to-day operations",
        paragraphs: [
          "The starting point is the workflow: who uses the system, what information they need, and which manual steps cause problems. An existing product may be enough; custom development is appropriate when the requirements justify it.",
        ],
        items: [
          "Full-stack web applications and database-backed systems",
          "Internal business tools and administrative systems",
          "Workflow automation",
          "Dashboards and reporting",
          "API development and third-party integrations",
          "Content management systems and customer portals",
        ],
      },
      {
        title: "Define a focused first version",
        paragraphs: [
          "Discovery establishes the key users, data, integrations, permissions, and operational responsibilities. Deliverables and milestones are agreed before development, with room to identify a smaller useful first release.",
          "Deployment, documentation, and future maintenance needs are considered alongside functionality. Ongoing support is discussed separately according to the application requirements.",
        ],
      },
      {
        title: "Experience with clear attribution",
        paragraphs: [
          "The portfolio includes independent software engineering projects alongside professional employment work. Prototypes and projects in development are identified by their current status; they demonstrate engineering approaches rather than completed customer products.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you connect tools we already use?",
        answer:
          "Potential integrations are reviewed against the available APIs, access, data requirements, and service restrictions. Feasibility and scope are established before implementation.",
      },
      {
        question: "How is a software project estimated?",
        answer:
          "A discovery discussion identifies workflows, users, data, functionality, integrations, and ongoing responsibilities. The studio then proposes a defined scope and project-specific estimate.",
      },
      {
        question: "Is custom software always the best choice?",
        answer:
          "No. A supported existing tool may meet your needs more simply. Recommendations begin with the business problem and consider the cost of maintaining the solution over time.",
      },
    ],
    inquiryHref: "/contact?service=custom-software",
    inquiryLabel: "Discuss Your Software Project",
    projectSlugs: ["timepunch", "portfolio-generator", "rpg-engine"],
  },
];
