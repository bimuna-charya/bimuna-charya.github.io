import type { Icons } from '../utils/icons'
type Group = { title: string; icon: keyof typeof Icons; items: string[] }
type Project = Omit<Group, 'items'> & {
  filters: string[]; category: string; status: 'Completed'; problem: string; description: string
  features: string[]; technologies: string[]; value: string
}
type Certificate = { title: string; category: string; details: string[]; status: 'Completed'; image?: string }

export const navItems = ['Home','About','Experience','Skills','Projects','Education','Certifications','Contact']
  .map(label => ({ label, id: label.toLowerCase() }))
export const employer = 'Best Finance Company Limited'
export const location = 'Kathmandu, Nepal'
export const contactEmail = 'bimunacharya9@gmail.com'
export const cvUrl = '/Bimun-Acharya-CV.pdf'
export const socials = [
  {label:'LinkedIn', icon:'linkedin', href:'https://www.linkedin.com/in/bimun-acharya-254162381/'},
  {label:'GitHub', icon:'github', href:'https://github.com/bimuna-charya'},
] as const
export const profile = {
  "intro": "Based in Kathmandu, Nepal, I build software for banking teams, automate loan documentation and connect enterprise systems. I also support branch networks and security.",
  "about": [
    "I am an IT professional currently working at Best Finance Company Limited, where my work spans enterprise software development, banking process automation, database engineering, systems integration, networking and IT infrastructure support.",
    "I have completed multiple enterprise applications that address practical banking requirements, including loan document automation, customer verification, compliance reporting, CCTV monitoring, document management and financial data analytics.",
    "My technical experience combines modern full-stack development with Microsoft SQL Server, enterprise authentication, core banking integrations and network security technologies."
  ],
  "experience": "Working within the IT Department of a financial institution, contributing to enterprise application development, banking automation, database engineering, systems integration, network security and branch-level IT infrastructure support.",
  "responsibilities": [
  {
    "title": "Software development",
    "items": [
      "Developed full-stack applications using React, TypeScript, Python and FastAPI",
      "Implemented authentication, authorization and role-based access control"
    ]
  },
  {
    "title": "Banking systems",
    "items": [
      "Automated loan documentation and legal notice generation",
      "Developed customer verification and compliance reporting systems",
      "Worked with CBS, LMS, HRMS and enterprise system integrations"
    ]
  },
  {
    "title": "Database engineering",
    "items": [
      "Designed SQL-based customer search and financial reporting solutions",
      "Supported database management and SQL Server operations"
    ]
  },
  {
    "title": "Infrastructure and security",
    "items": [
      "Worked with Active Directory, LDAP and Group Policy",
      "Supported FortiGate firewall and FortiClient technologies",
      "Supported enterprise networking and branch-level IT infrastructure",
      "Performed endpoint troubleshooting and remote access configuration"
    ]
  }
],
  "focus": "Continuously expanding my expertise in enterprise software development, banking technology, database engineering and secure IT infrastructure."
}

export const specialties: Group[] = [
  {
    "title": "Banking Technology",
    "icon": "backend",
    "items": [
      "Core Banking System (CBS)",
      "Loan Management System (LMS)",
      "Banking process automation",
      "Compliance systems"
    ]
  },
  {
    "title": "Enterprise Software Development",
    "icon": "code",
    "items": [
      "Full-stack web applications",
      "React and TypeScript",
      "Python and FastAPI",
      "REST API development"
    ]
  },
  {
    "title": "Database Engineering",
    "icon": "database",
    "items": [
      "Microsoft SQL Server",
      "SQL queries and data extraction",
      "Database integration",
      "Financial reporting"
    ]
  },
  {
    "title": "Process Automation",
    "icon": "tools",
    "items": [
      "Loan documentation",
      "Legal notice generation",
      "Document approval workflows",
      "Report generation"
    ]
  },
  {
    "title": "Security and Access Control",
    "icon": "security",
    "items": [
      "LDAP authentication",
      "Active Directory",
      "Role-based access control",
      "JWT authentication",
      "FortiGate and FortiClient"
    ]
  },
  {
    "title": "IT Infrastructure",
    "icon": "network",
    "items": [
      "Enterprise networking",
      "Branch-level IT support",
      "Endpoint management",
      "Windows administration",
      "Remote connectivity"
    ]
  }
]

export const skillGroups: Group[] = [
  {
    "title": "Frontend Development",
    "icon": "frontend",
    "items": [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design"
    ]
  },
  {
    "title": "Backend Development",
    "icon": "backend",
    "items": [
      "Python",
      "FastAPI",
      "REST APIs",
      "Jinja2",
      "JWT Authentication",
      "Java",
      "Node.js fundamentals"
    ]
  },
  {
    "title": "Database Engineering",
    "icon": "database",
    "items": [
      "Microsoft SQL Server",
      "SQL Server Management Studio (SSMS)",
      "T-SQL",
      "SQL JOINs",
      "Stored Procedures",
      "Database Views",
      "Parameterized Queries",
      "JSON Data Extraction",
      "SQLite",
      "MySQL",
      "Oracle SQL",
      "MongoDB"
    ]
  },
  {
    "title": "Banking and Enterprise Systems",
    "icon": "code",
    "items": [
      "Core Banking System (CBS)",
      "Loan Management System (LMS)",
      "Human Resource Management System (HRMS)",
      "Banking Automation",
      "Compliance Systems",
      "Financial Reporting",
      "Document Management Systems",
      "Enterprise System Integration"
    ]
  },
  {
    "title": "Networking and Network Security",
    "icon": "network",
    "items": [
      "FortiGate Firewall",
      "FortiClient",
      "Firewall Policies",
      "Firewall Routing",
      "Source NAT (SNAT)",
      "Destination NAT (DNAT)",
      "VPN Connectivity",
      "TCP/IP",
      "DNS",
      "DHCP",
      "Network Troubleshooting",
      "Remote Access"
    ]
  },
  {
    "title": "Systems Administration and Security",
    "icon": "security",
    "items": [
      "Active Directory",
      "LDAP",
      "Group Policy",
      "Windows Administration",
      "Role-Based Access Control",
      "Endpoint Management",
      "Tailscale",
      "Remote Desktop Protocol (RDP)",
      "Kali Linux fundamentals"
    ]
  },
  {
    "title": "Cloud and DevOps",
    "icon": "cloud",
    "items": [
      "AWS fundamentals",
      "Microsoft Azure fundamentals",
      "Docker",
      "Git",
      "GitHub",
      "Environment Configuration"
    ]
  },
  {
    "title": "Development Tools",
    "icon": "tools",
    "items": [
      "Visual Studio Code",
      "SQL Server Management Studio",
      "Postman",
      "Codex",
      "WordPress"
    ]
  }
]

export const projectFilters = ['All', 'Banking', 'Automation', 'Database', 'Integration', 'Monitoring']

export const projects: Project[] = [
  {
    "title": "Loan Document Automation System",
    "filters": ["Banking","Automation","Database","Integration"],
    "category": "Banking Process Automation",
    "status": "Completed",
    "problem": "Preparing several loan documents required staff to enter the same information repeatedly.",
    "description": "Developed a banking document automation solution that extracts structured loan information from the Loan Management System and supports the preparation of multiple legal and loan documents.",
    "features": [
      "Automated loan data extraction",
      "Multiple loan categories",
      "Borrower and guarantor information",
      "Loan deeds",
      "Letters of disbursement",
      "Personal guarantees",
      "Promissory notes",
      "Reusable document data workflows"
    ],
    "technologies": [
      "Microsoft SQL Server",
      "T-SQL",
      "SSMS",
      "SQL JOINs",
      "JSON extraction",
      "LMS integration"
    ],
    "value": "Reduces repetitive data entry and supports consistent preparation of loan documents.",
    "icon": "loan"
  },
  {
    "title": "Compliance Verification and Blocking System",
    "filters": ["Banking"],
    "category": "Banking Compliance",
    "status": "Completed",
    "problem": "Identity checks, blocking decisions and reports needed a consistent record of each case.",
    "description": "Developed a centralized customer verification and blocking system that supports structured identity information, compliance workflows and standardized report generation.",
    "features": [
      "Customer verification",
      "Customer blocking workflows",
      "Citizenship and National ID information",
      "Customer and family details",
      "Permanent and temporary address management",
      "AD and BS date handling",
      "Administrator-controlled report templates",
      "Compliance report generation"
    ],
    "technologies": [
      "Identity verification",
      "Compliance reporting",
      "Report templates"
    ],
    "value": "Supports standardized customer verification and compliance reporting processes.",
    "icon": "security"
  },
  {
    "title": "CCTV Status Management System",
    "filters": ["Monitoring","Integration"],
    "category": "Enterprise Monitoring",
    "status": "Completed",
    "problem": "Administrators needed a single place to check weekly submissions and identify branch equipment issues.",
    "description": "Developed a centralized application for managing CCTV status reports across branch offices, enabling administrators to monitor submissions and equipment issues.",
    "features": [
      "Administrator dashboard",
      "Branch Manager portal",
      "Weekly CCTV status reporting",
      "Photographic evidence submission",
      "LDAP authentication",
      "Role-based access control",
      "HRMS synchronization",
      "Centralized monitoring"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "FastAPI",
      "LDAP",
      "JWT",
      "SQLite"
    ],
    "value": "Improves visibility into branch-level CCTV status and reporting.",
    "icon": "camera"
  },
  {
    "title": "CBS Universal Customer Search API",
    "filters": ["Banking","Database","Integration"],
    "category": "Core Banking Integration",
    "status": "Completed",
    "problem": "Staff needed to locate account records even when only one customer identifier was available.",
    "description": "Developed a unified customer search solution that retrieves structured customer and account information from core banking data using multiple identification parameters.",
    "features": [
      "Multi-parameter customer search",
      "Client Code and Main Code search",
      "Customer name and phone number search",
      "Citizenship and National ID information",
      "Account information retrieval",
      "Family and address details",
      "Dormant and blocked account status",
      "Parameterized SQL queries"
    ],
    "technologies": [
      "Microsoft SQL Server",
      "T-SQL",
      "SQL JOINs",
      "Parameterized queries",
      "API design"
    ],
    "value": "Simplifies customer information retrieval through a unified search workflow.",
    "icon": "search"
  },
  {
    "title": "Legal Notice Generator",
    "filters": ["Banking","Automation"],
    "category": "Legal and Recovery Automation",
    "status": "Completed",
    "problem": "Notice periods, languages and document lengths vary across overdue loans.",
    "description": "Developed a bilingual legal notice generation system for preparing structured overdue loan notices with configurable notice periods and dynamic document layouts.",
    "features": [
      "Nepali and English document generation",
      "Dynamic notice periods",
      "Borrower and guarantor information",
      "Collateral details",
      "Multi-page A4 document generation",
      "Dynamic page overflow",
      "Print preview",
      "Administrator settings"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "FastAPI",
      "Jinja2",
      "SQL",
      "JSON"
    ],
    "value": "Supports consistent legal notice preparation and reduces repetitive document formatting.",
    "icon": "legal"
  },
  {
    "title": "Document Update Dashboard",
    "filters": ["Automation"],
    "category": "Enterprise Document Management",
    "status": "Completed",
    "problem": "Branches needed to update documents without granting access to unrelated records or losing approval history.",
    "description": "Developed a secure document management dashboard that supports branch-specific access, document updates, approval workflows and auditability.",
    "features": [
      "Role-based access control",
      "Branch-level data restrictions",
      "Document update workflows",
      "Approval management",
      "Audit logs",
      "Administrative access",
      "Enterprise authentication"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "FastAPI",
      "SQL Server",
      "Docker",
      "Alembic",
      "LDAP"
    ],
    "value": "Supports controlled document updates and accountable approval processes.",
    "icon": "folder"
  },
  {
    "title": "Dormant Account Analytics System",
    "filters": ["Banking","Database","Monitoring"],
    "category": "Financial Data Analytics",
    "status": "Completed",
    "problem": "Branch teams needed to compare changes in dormant accounts with bank-wide trends.",
    "description": "Developed a SQL-based reporting solution that provides branch-level analysis of dormant accounts and enables comparison of account counts and balances.",
    "features": [
      "Branch-wise dormant account reporting",
      "Dormant account counts",
      "Total and average account balances",
      "Percentage analysis",
      "Daily comparisons",
      "Client-level identification",
      "Consolidated reporting"
    ],
    "technologies": [
      "Microsoft SQL Server",
      "T-SQL",
      "SQL aggregation",
      "Financial data analytics"
    ],
    "value": "Improves visibility into dormant account trends and supports branch-level monitoring.",
    "icon": "analytics"
  }
]

export const focus: (Omit<Group, 'items'> & { text: string })[] = [
  {
    "title": "Enterprise Banking Automation",
    "icon": "tools",
    "text": "Developing expertise in efficient and maintainable banking workflows."
  },
  {
    "title": "Database and API Engineering",
    "icon": "database",
    "text": "Strengthening database design, SQL development and enterprise integration capabilities."
  },
  {
    "title": "Networking and Network Security",
    "icon": "network",
    "text": "Expanding knowledge of FortiGate, FortiClient, firewall technologies, enterprise networking and secure connectivity."
  },
  {
    "title": "Cloud and DevOps",
    "icon": "cloud",
    "text": "Developing knowledge of cloud infrastructure, containerization and application deployment."
  }
]


export const additionalWork = [
  ['Banking and integration', 'NPX Settlement Account API', 'HRMS integration', 'Interest rate document automation'],
  ['Access and security', 'Active Directory and LDAP integration', 'USB restrictions and Group Policy management', 'FortiGate firewall and FortiClient support'],
  ['Branch infrastructure', 'Network troubleshooting and branch IT support', 'Remote access configuration', 'Endpoint management and Windows administration'],
  ['Operations and design', 'Branch printer automation', 'SQL Server installation and configuration', 'Corporate branding and digital design'],
]
export const education = [
  ['Dec 2022 – Oct 2025', 'BSc.IT Computer System Engineering', 'University of Sunderland, United Kingdom', 'Studied through ISMT College, Nepal'],
  ['2020 – 2021', 'Higher Secondary Education (+2) · Management', 'Milestone International College'],
]
export const certificates: Certificate[] = [
  { title:'Basic FortiGate Training', category:'Networking and Security', status:'Completed',
    details:['Certificate of Completion issued by Neology Next Pvt. Ltd.', 'December 7–11, 2026 · 5 days', 'Issued December 11, 2026', 'Trainer: Mr. Suprim Chitrakar, Senior Network Engineer', 'Participant organization: ' + employer] },
  { title:'Java Programming', category:'Software Development', status:'Completed', details:[] },
  { title:'WordPress Development', category:'Web Development', status:'Completed', details:[] },
]

export const completedCount = projects.filter(p => p.status === 'Completed').length
