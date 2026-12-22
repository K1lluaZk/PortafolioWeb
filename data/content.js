// Content shown on the portfolio.
// Translatable fields use the shape `{ es: '...', en: '...' }`;
// plain values (URLs, icons, tech names) are shared by both languages.

export const profile = {
  name: 'Mario Suero',
  alias: 'K1lluaZk',
  role: {
    es: 'Desarrollador de Software | Automatización y QA',
    en: 'Software Developer | Automation & QA',
  },
  tagline: {
    es: 'Construyo soluciones digitales eficientes, escalables y con atención al detalle en cada línea de código.',
    en: 'I build efficient, scalable digital solutions with attention to detail in every line of code.',
  },
  email: 'mario.suerodejesus@gmail.com',
  location: { es: 'República Dominicana', en: 'Dominican Republic' },
  github: 'https://github.com/K1lluaZk',
  linkedin:
    'https://www.linkedin.com/in/mario-de-jesus-suero-de-leon-4431602a8',
  cv: 'assets/cv/mario-suero-cv.pdf',
  available: true,
};

export const about = {
  title: { es: 'Sobre mí', en: 'About me' },
  subtitle: { es: 'Conóceme', en: 'Get to know me' },
  description: {
    es: 'Soy Desarrollador de software junior con enfoque en automatización de procesos e integración de sistemas, con experiencia formativa en desarrollo Full Stack y participación en entornos QA, aplicando conocimientos de desarrollo, pruebas y validación de soluciones tecnológicas.',
    en: "I'm a junior software developer focused on process automation and systems integration, with training in Full Stack development and experience in QA environments, applying development, testing and validation skills to technology solutions.",
  },
  values: [
    {
      icon: 'code',
      title: { es: 'Código limpio', en: 'Clean code' },
      description: {
        es: 'Desarrollo de soluciones mantenibles, automatización de procesos, integración de IA generativa y construcción de agentes inteligentes.',
        en: 'Maintainable solutions, process automation, generative AI integration and intelligent agent development.',
      },
    },
    {
      icon: 'stack',
      title: { es: 'Full Stack', en: 'Full Stack' },
      description: {
        es: 'Diseño e integración de soluciones de extremo a extremo, gestión de bases de datos SQL, consumo de APIs y plataformas Low-Code.',
        en: 'End-to-end solution design and integration, SQL database management, API consumption and Low-Code platforms.',
      },
    },
    {
      icon: 'design',
      title: { es: 'UI/UX', en: 'UI/UX' },
      description: {
        es: 'Diseño de interfaces responsivas, accesibles y centradas en el usuario, aplicando principios de usabilidad y experiencia digital.',
        en: 'Responsive, accessible, user-centered interfaces built on usability and digital experience principles.',
      },
    },
    {
      icon: 'team',
      title: { es: 'Trabajo en equipo (CI/CD)', en: 'Teamwork (CI/CD)' },
      description: {
        es: 'Colaboración bajo Scrum y Kanban, fundamentos de PMI, integración continua, gestión de proyectos y conocimiento de normativas de protección de datos.',
        en: 'Collaboration with Scrum and Kanban, PMI fundamentals, continuous integration, project management and knowledge of data protection regulations.',
      },
    },
  ],
};

export const technologies = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'EJS', icon: 'ejs' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'C#', icon: 'csharp' },
      { name: '.NET', icon: 'dotnet' },
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'RestAPIs', icon: 'windowsterminal' },
    ],
  },
  {
    category: { es: 'Bases de datos', en: 'Databases' },
    items: [
      { name: 'SQL Server', icon: 'microsoftsqlserver' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Sqlite', icon: 'sqlite' },
    ],
  },
  {
    category: {
      es: 'Servicios y Plataformas / Cloud',
      en: 'Services & Platforms / Cloud',
    },
    items: [
      { name: 'Azure', icon: 'microsoftazure' },
      { name: 'AWS', icon: 'amazonaws' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'AzureDevops', icon: 'azuredevops' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Jira', icon: 'jira' },
      { name: 'Power Platform', icon: 'paddle' },
    ],
  },
  {
    category: { es: 'Herramientas', en: 'Tools' },
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'visualstudiocode' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'Cursor', icon: 'openbadges' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'NPM', icon: 'npm' },
      { name: 'phpMyAdmin', icon: 'phpmyadmin' },
      { name: 'Selenium', icon: 'selenium' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Power automate', icon: 'powerautomate' },
      { name: 'Power apps', icon: 'powerapps' },
      { name: 'n8n', icon: 'nano' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
];

export const projectTypes = {
  web: { es: 'Aplicación web', en: 'Web app' },
  mobile: { es: 'Aplicación móvil', en: 'Mobile app' },
  desktop: { es: 'Desktop', en: 'Desktop' },
};

export const projects = [
  {
    id: 1,
    title: 'HunterChat',
    description: {
      es: 'Una aplicación de mensajería instantánea moderna, rápida y minimalista, diseñada para conversaciones fluidas y escalables.',
      en: 'A modern, fast and minimalist instant messaging app designed for smooth, scalable conversations.',
    },
    image: 'assets/images/projects/hunterchat.jpg',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express', 'SQLite', 'Socket.io', 'Turso', 'Docker'],
    github: 'https://github.com/K1lluaZk/HunterChat',
    demo: 'https://hunterchat-production.up.railway.app/',
    status: 'live',
    type: 'web',
    year: '2026',
  },
  {
    id: 2,
    title: 'NodeStock',
    description: {
      es: 'Una solución moderna para la administración de inventarios, control de movimientos, gestión de categorías y usuarios con autenticación segura basada en JWT.',
      en: 'A modern solution for inventory management, stock movement tracking, and category and user management with secure JWT-based authentication.',
    },
    image: 'assets/images/projects/nodestock.jpg',
    technologies: ['Node.js', 'Express', 'Firebase', 'Firestore', 'JWT', 'Tailwind CSS', 'EJS', 'MVC'],
    github: 'https://github.com/K1lluaZk/NodeStock',
    demo: 'https://nodestock-bile.onrender.com/',
    status: 'live',
    type: 'web',
    year: '2026',
  },
  {
    id: 3,
    title: 'Fluxo',
    description: {
      es: 'Una aplicación moderna, intuitiva y completamente offline diseñada para ayudarte a administrar tus ingresos, gastos y recordatorios financieros de forma sencilla y eficiente.',
      en: 'A modern, intuitive and fully offline app designed to help you manage your income, expenses and financial reminders simply and efficiently.',
    },
    image: 'assets/images/projects/fluxo.jpg',
    technologies: [{ es: 'Desarrollo Movil', en: 'Mobile Development' }, 'Flutter', 'Dart', 'Hive', 'Provider', 'Material 3', 'Android Studio'],
    github: 'https://github.com/K1lluaZk/Fluxo',
    demo: 'https://github.com/K1lluaZk/Fluxo/releases',
    status: 'development',
    type: 'mobile',
    year: '2026',
  },
  {
    id: 4,
    title: 'Huru',
    description: {
      es: 'Una Tienda online (e-commerce) full-stack que permite gestionar productos, usuarios, carrito de compras y pedidos, con un panel administrativo.',
      en: 'A full-stack online store (e-commerce) to manage products, users, shopping cart and orders, with an admin dashboard.',
    },
    image: 'assets/images/projects/huru.jpg',
    technologies: ['React', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma ORM', 'Neon'],
    github: 'https://github.com/K1lluaZk/Huru',
    demo: 'https://huru-4j1oaxojw-k1lluazks-projects.vercel.app/',
    status: 'development',
    type: 'web',
    year: '2026',
  },
  {
    id: 5,
    title: 'FateChat',
    description: {
      es: 'Una aplicación de mensajería instantánea moderna y segura, construida con tecnologías web contemporáneas.',
      en: 'A modern, secure instant messaging app built with contemporary web technologies.',
    },
    image: 'assets/images/projects/fatechat.jpg',
    technologies: ['HTML5', 'CSS', 'JavaScript', 'TypeScript', 'InsForge', 'Tailwind CSS'],
    github: 'https://github.com/DogitoMB2006/fatechat',
    demo: 'https://www.fatechat.net/',
    status: 'live',
    type: 'web',
    year: '2026',
  },
  {
    id: 6,
    title: 'HumanizadorIA',
    description: {
      es: 'Una aplicación web que utiliza inteligencia artificial para humanizar textos, mejorando la legibilidad y el estilo de escritura.',
      en: 'A web app that uses artificial intelligence to humanize texts, improving readability and writing style.',
    },
    image: 'assets/images/projects/HumanizadorIA.jpg',
    technologies: ['HTML5', '.NET', 'C#', 'Tailwind CSS', 'Docker', { es: 'Arquitectura Limpia', en: 'Clean Architecture' }],
    github: 'https://github.com/K1lluaZk/HumanizadorIA',
    demo: 'https://humanizadoria.onrender.com/',
    status: 'development',
    type: 'web',
    year: '2026',
  },
  {
    id: 7,
    title: { es: '¿Vale la pena hoy?', en: 'Is it worth it today?' },
    description: {
      es: 'Una aplicación web que ayuda a decidir si conviene comprar un smartphone, comparando precios, soporte y alternativas con datos de MobileAPI.',
      en: 'A web app that helps you decide whether a smartphone is worth buying, comparing prices, support and alternatives with MobileAPI data.',
    },
    image: 'assets/images/projects/ValeLaPena.JPG',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'MobileAPI.dev'],
    github: 'https://github.com/K1lluaZk/ValeLaPena',
    demo: 'https://valelapena-tawny.vercel.app/',
    status: 'development',
    type: 'web',
    year: '2026',
  },
  {
    id: 8,
    title: 'Tasky',
    description: {
      es: 'Una aplicación moderna e intuitiva diseñada para ayudarte a organizar tus tareas, categorías y eventos personales de forma sencilla y eficiente, con almacenamiento local y funcionamiento offline.',
      en: 'A modern, intuitive app designed to help you organize your tasks, categories and personal events simply and efficiently, with local storage and offline support.',
    },
    image: 'assets/images/projects/Tasky.jpeg',
    technologies: [{ es: 'Desarrollo Móvil', en: 'Mobile Development' }, 'Flutter', 'Dart', 'Drift', 'SQLite', 'Riverpod', 'GoRouter', 'Material 3', 'Figma'],
    github: 'https://github.com/K1lluaZk/Tasky',
    demo: 'https://github.com/K1lluaZk/Tasky/releases',
    status: 'development',
    type: 'mobile',
    year: '2026',
  },
];

export const experience = [
  {
    title: { es: 'Desarrollador de Software', en: 'Software Developer' },
    company: {
      es: 'Proyectos personales / Freelance',
      en: 'Personal projects / Freelance',
    },
    period: { es: '2026 — Actualidad', en: '2026 — Present' },
    description: {
      es: 'Desarrollo de aplicaciones web full stack, desde el diseño de bases de datos hasta interfaces de usuario.',
      en: 'Full stack web application development, from database design to user interfaces.',
    },
    bullets: [
      {
        es: 'Construcción de APIs REST y aplicaciones web responsivas.',
        en: 'Building REST APIs and responsive web applications.',
      },
      {
        es: 'Implementación de autenticación, CRUD y pruebas automatizadas.',
        en: 'Implementing authentication, CRUD and automated tests.',
      },
      {
        es: 'Uso de Git y metodologías ágiles para gestión de proyectos.',
        en: 'Using Git and agile methodologies for project management.',
      },
    ],
  },
  {
    title: {
      es: 'Pasante de Desarrollo de Software',
      en: 'Software Development Intern',
    },
    company: {
      es: 'Ministerio de Industria, Comercio y Mipymes (MICM)',
      en: 'Ministry of Industry, Commerce and MSMEs (MICM)',
    },
    period: { es: 'Octubre 2026 — Diciembre 2026', en: 'October 2026 — December 2026' },
    description: {
      es: 'Desarrollador de software con enfoque en automatización de procesos e integración de sistemas.',
      en: 'Software developer focused on process automation and systems integration.',
    },
    bullets: [
      {
        es: 'Desarrollo e implementación de soluciones de automatización de procesos.',
        en: 'Developing and implementing process automation solutions.',
      },
      {
        es: 'Diseño de flujos de trabajo para reducir tareas manuales.',
        en: 'Designing workflows to reduce manual tasks.',
      },
      {
        es: 'Integración de herramientas y sistemas.',
        en: 'Integrating tools and systems.',
      },
      {
        es: 'Análisis de procesos para identificar oportunidades de automatización.',
        en: 'Analyzing processes to identify automation opportunities.',
      },
      {
        es: 'Mantenimiento y optimización de soluciones existentes.',
        en: 'Maintaining and optimizing existing solutions.',
      },
      {
        es: 'Desarrollo de lógica y validaciones mediante programación.',
        en: 'Developing logic and validations through code.',
      },
    ],
  },
];

export const education = [
  {
    title: {
      es: 'Fundamentos de Arquitectura de Software',
      en: 'Software Architecture Fundamentals',
    },
    company: 'Platzi',
    period: '2026',
    description: {
      es: 'Curso introductorio sobre principios, patrones y conceptos fundamentales para el diseño de arquitecturas de software.',
      en: 'Introductory course on the principles, patterns and core concepts of software architecture design.',
    },
    bullets: [
      {
        es: 'Principios fundamentales del diseño y la arquitectura de software.',
        en: 'Core principles of software design and architecture.',
      },
      {
        es: 'Comprensión de patrones arquitectónicos y separación de responsabilidades.',
        en: 'Understanding architectural patterns and separation of concerns.',
      },
      {
        es: 'Análisis de escalabilidad, mantenibilidad y organización de sistemas de software.',
        en: 'Analysis of scalability, maintainability and software system organization.',
      },
    ],
  },
  {
    title: { es: 'Automatización con n8n', en: 'Automation with n8n' },
    company: 'Platzi',
    period: '2026',
    description: {
      es: 'Curso sobre diseño e implementación de flujos de automatización e integración de servicios mediante n8n.',
      en: 'Course on designing and implementing automation workflows and service integrations with n8n.',
    },
    bullets: [
      {
        es: 'Creación y configuración de workflows utilizando nodos de n8n.',
        en: 'Creating and configuring workflows using n8n nodes.',
      },
      {
        es: 'Integración de APIs y servicios externos mediante solicitudes HTTP.',
        en: 'Integrating APIs and external services through HTTP requests.',
      },
      {
        es: 'Automatización de procesos y transferencia de información entre aplicaciones.',
        en: 'Automating processes and transferring data between applications.',
      },
    ],
  },
  {
    title: { es: 'Fundamentos de Azure DevOps', en: 'Azure DevOps Fundamentals' },
    company: "O'Reilly",
    period: '2026',
    description: {
      es: 'Formación en los fundamentos de Azure DevOps y su aplicación en la gestión del ciclo de vida del desarrollo de software, colaboración técnica y automatización de procesos de entrega.',
      en: 'Training in Azure DevOps fundamentals and their application to software development lifecycle management, technical collaboration and delivery automation.',
    },
    bullets: [
      {
        es: 'Comprensión de los principios de integración continua (CI) y entrega continua (CD) mediante prácticas DevOps.',
        en: 'Understanding continuous integration (CI) and continuous delivery (CD) principles through DevOps practices.',
      },
      {
        es: 'Gestión de repositorios, control de versiones y colaboración en proyectos de desarrollo.',
        en: 'Repository management, version control and collaboration on development projects.',
      },
      {
        es: 'Fundamentos de planificación, seguimiento de tareas y gestión de proyectos mediante Azure Boards.',
        en: 'Planning, task tracking and project management fundamentals with Azure Boards.',
      },
    ],
  },
  {
    title: { es: 'Power Automate Avanzado', en: 'Advanced Power Automate' },
    company: "O'Reilly",
    period: '2026',
    description: {
      es: 'Curso técnico sobre automatización avanzada de procesos empresariales mediante Microsoft Power Automate.',
      en: 'Technical course on advanced business process automation with Microsoft Power Automate.',
    },
    bullets: [
      {
        es: 'Diseño y desarrollo de flujos automatizados para procesos empresariales.',
        en: 'Designing and building automated flows for business processes.',
      },
      {
        es: 'Implementación de condiciones, validaciones y manejo de datos en flujos de trabajo.',
        en: 'Implementing conditions, validations and data handling in workflows.',
      },
      {
        es: 'Integración con servicios y herramientas del ecosistema Microsoft.',
        en: 'Integration with services and tools from the Microsoft ecosystem.',
      },
    ],
  },
  {
    title: { es: 'Curso de Cloud Computing', en: 'Cloud Computing Course' },
    company: 'Google',
    period: '2026',
    description: {
      es: 'Curso introductorio sobre computación en la nube, sus fundamentos, servicios y aplicaciones en entornos tecnológicos.',
      en: 'Introductory course on cloud computing, its fundamentals, services and applications in technology environments.',
    },
    bullets: [
      {
        es: 'Fundamentos de Cloud Computing y principales modelos de servicios en la nube.',
        en: 'Cloud Computing fundamentals and the main cloud service models.',
      },
      {
        es: 'Conceptos de infraestructura, almacenamiento y recursos computacionales en la nube.',
        en: 'Cloud infrastructure, storage and compute resource concepts.',
      },
      {
        es: 'Aplicaciones de la computación en la nube en el desarrollo, despliegue y escalabilidad de soluciones tecnológicas.',
        en: 'Applying cloud computing to the development, deployment and scalability of technology solutions.',
      },
    ],
  },
  {
    title: { es: 'Curso De Scrum Basico', en: 'Scrum Basics Course' },
    company: 'Scrum Inc',
    period: '2026',
    description: {
      es: 'Curso tecnico de scrum para gestión de proyectos y trabajo en equipo.',
      en: 'Technical Scrum course for project management and teamwork.',
    },
    bullets: [
      {
        es: 'Introducción a los principios y prácticas de Scrum.',
        en: 'Introduction to Scrum principles and practices.',
      },
      {
        es: 'Roles y responsabilidades en un equipo Scrum.',
        en: 'Roles and responsibilities in a Scrum team.',
      },
      {
        es: 'Planificación y seguimiento de proyectos utilizando Scrum.',
        en: 'Planning and tracking projects using Scrum.',
      },
    ],
  },
  {
    title: { es: 'Curso De Docker', en: 'Docker Course' },
    company: 'Edutin Academy',
    period: '2026',
    description: {
      es: 'Curso tecnico de docker para contenerización de aplicaciones y dockerprojects.',
      en: 'Technical Docker course on application containerization and Docker projects.',
    },
    bullets: [
      {
        es: 'Configuración y gestión de contenedores con Docker.',
        en: 'Configuring and managing containers with Docker.',
      },
      {
        es: 'Implementación de dockerprojects.',
        en: 'Implementing Docker projects.',
      },
      {
        es: 'Buenas prácticas en la creación de imágenes y contenedores.',
        en: 'Best practices for building images and containers.',
      },
    ],
  },
  {
    title: {
      es: 'Habilidades de Liderazgo de Equipos',
      en: 'Team Leadership Skills',
    },
    company: {
      es: 'Instituto Dominicano de las Telecomunicaciones - INDOTEL',
      en: 'Dominican Telecommunications Institute - INDOTEL',
    },
    period: '2025 — 2026',
    description: {
      es: 'Curso sobre habilidades de liderazgo y gestión de equipos de desarrollo.',
      en: 'Course on leadership skills and development team management.',
    },
    bullets: [
      {
        es: 'Aplicación de principios de liderazgo ágil y gestión de equipos.',
        en: 'Applying agile leadership and team management principles.',
      },
      {
        es: 'Negociación y resolución constructiva de conflictos.',
        en: 'Negotiation and constructive conflict resolution.',
      },
      {
        es: 'Alineación de stakeholders y diseño de planes de bienestar',
        en: 'Stakeholder alignment and well-being plan design.',
      },
    ],
  },
  {
    title: { es: 'Desarrollo Web Full Stack', en: 'Full Stack Web Development' },
    company: {
      es: 'Instituto Dominicano de las Telecomunicaciones - INDOTEL',
      en: 'Dominican Telecommunications Institute - INDOTEL',
    },
    period: '2025 — 2026',
    description: {
      es: 'Curso tecnico de desarrollo web full stack con enfoque en tecnologías modernas.',
      en: 'Technical full stack web development course focused on modern technologies.',
    },
    bullets: [
      {
        es: 'Desarrollo con Node.js, Express y bases de datos relacionales.',
        en: 'Development with Node.js, Express and relational databases.',
      },
      {
        es: 'Interfaces web con React, HTML y CSS.',
        en: 'Web interfaces with React, HTML and CSS.',
      },
      {
        es: 'Buenas prácticas en desarrollo web y control de versiones con Git.',
        en: 'Web development best practices and version control with Git.',
      },
    ],
  },
  {
    title: {
      es: 'Curso de Fundamentos De Python',
      en: 'Python Fundamentals Course',
    },
    company: 'Cisco Networking Academy',
    period: '2025',
    description: {
      es: 'Curso tecnico de fundamentos de programación en Python para desarrollo de aplicaciones.',
      en: 'Technical course on Python programming fundamentals for application development.',
    },
    bullets: [
      {
        es: 'Fundamentos de programación y estructuras de datos en Python.',
        en: 'Programming fundamentals and data structures in Python.',
      },
      {
        es: 'Desarrollo de aplicaciones con Python.',
        en: 'Application development with Python.',
      },
      {
        es: 'Buenas prácticas en programación y resolución de problemas.',
        en: 'Programming best practices and problem solving.',
      },
    ],
  },
  {
    title: { es: 'Curso de IT Essentials', en: 'IT Essentials Course' },
    company: 'Cisco Networking Academy',
    period: '2024',
    description: {
      es: 'Curso tecnico de fundamentos de hardware, software y redes para soporte técnico.',
      en: 'Technical course on hardware, software and networking fundamentals for technical support.',
    },
    bullets: [
      {
        es: 'Fundamentos de hardware y software de computadoras.',
        en: 'Computer hardware and software fundamentals.',
      },
      {
        es: 'Conceptos básicos de redes y conectividad.',
        en: 'Networking and connectivity basics.',
      },
      {
        es: 'Buenas prácticas en resolución de problemas y soporte técnico.',
        en: 'Troubleshooting and technical support best practices.',
      },
    ],
  },
  {
    title: {
      es: 'Tecnólogo en Desarrollo de Software',
      en: 'Software Development Technologist',
    },
    company: {
      es: 'Instituto Tecnológico de Las Américas (ITLA)',
      en: 'Technological Institute of the Americas (ITLA)',
    },
    period: { es: '2024 — Actualidad', en: '2024 — Present' },
    description: {
      es: 'Formación técnica en desarrollo de software con enfoque en aplicaciones web y programación orientada a objetos.',
      en: 'Technical training in software development focused on web applications and object-oriented programming.',
    },
    bullets: [
      {
        es: 'Desarrollo con .NET, C# y arquitectura MVC.',
        en: 'Development with .NET, C# and MVC architecture.',
      },
      {
        es: 'Proyectos con arquitectura MVC, Metodologias Agiles y patrones de diseño.',
        en: 'Projects using MVC architecture, Agile methodologies and design patterns.',
      },
      {
        es: 'Control de versiones con Git en entornos colaborativos.',
        en: 'Version control with Git in collaborative environments.',
      },
    ],
  },
];

export const certifications = [
  {
    name: { es: 'Certificación Desarrollador Full Stack ', en: 'Full Stack Developer Certification' },
    issuer: 'Certiplus',
    year: '2026',
    icon: 'certiplus',
  },
  {
    name: { es: 'Certificación en Cloud Computing', en: 'Cloud Computing Certification' },
    issuer: 'Google',
    year: '2026',
    icon: 'google',
  },
  {
    name: { es: 'Certificación en Scrum Basico', en: 'Scrum Basics Certification' },
    issuer: 'Scrum Inc',
    year: '2026',
    icon: 'scrumalliance',
  },
  {
    name: { es: 'Certificación en Docker', en: 'Docker Certification' },
    issuer: 'Edutin Academy',
    year: '2026',
    icon: 'docker',
  },
  {
    name: { es: 'Habilidades de Liderazgo de Equipos', en: 'Team Leadership Skills',
    },
    issuer: 'Indotel',
    year: '2025',
    icon: 'windowsterminal',
  },
  {
    name: { es: 'Desarrollo Web Full Stack', en: 'Full Stack Web Development' },
    issuer: 'Indotel',
    year: '2025',
    icon: 'windowsterminal',
  },
  {
    name: { es: 'Fundamentos De Python', en: 'Python Fundamentals' },
    issuer: 'Cisco Networking Academy',
    year: '2025',
    icon: 'cisco',
  },
  {
    name: { es: 'IT Essentials, Hardware y Software de Computadoras', en: 'IT Essentials, Computer Hardware and Software',
    },
    issuer: 'Cisco Networking Academy',
    year: '2024',
    icon: 'cisco',
  },
];

export const navLinks = [
  { href: '#hero', labelKey: 'nav.home' },
  { href: '#about', labelKey: 'nav.about' },
  { href: '#technologies', labelKey: 'nav.technologies' },
  { href: '#projects', labelKey: 'nav.projects' },
  { href: '#experience', labelKey: 'nav.experience' },
  { href: '#contact', labelKey: 'nav.contact' },
];

export const statusLabels = {
  live: { es: 'Live', en: 'Live' },
  development: { es: 'En desarrollo', en: 'In development' },
  archived: { es: 'Archivado', en: 'Archived' },
};
