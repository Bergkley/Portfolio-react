import logo from '../assets/images/Logo.png';
import flagBrazil from '../assets/images/flag-brasil-40.png';
import flagUsa from '../assets/images/flag-estados-unidos-40.png';
import flagSpain from '../assets/images/flag-espanha-40.png';
import profile520 from '../assets/images/photo-perfil-520.jpg';
import profile780 from '../assets/images/photo-perfil-780.jpg';
import portfolioOg from '../assets/images/Portfolio.png';
import projectSocial from '../assets/images/project-social-720.jpg';
import projectPortfolio from '../assets/images/project-portfolio-720.jpg';
import projectCanil from '../assets/images/project-canil-720.jpg';
import projectNextCommerce from '../assets/images/project-next-commerce-720.jpg';
import projectFilmes from '../assets/images/project-filmes-720.jpg';
import projectApiRestful from '../assets/images/project-api-restful-720.jpg';
import projectCrudPostgres from '../assets/images/project-crud-postgres-480.jpg';
import projectApiCliente from '../assets/images/project-api-cliente-720.jpg';
import projectAutenticacao from '../assets/images/project-autenticacao-626.jpg';
import projectSolidClean from '../assets/images/project-solid-clean-720.jpg';

export const assets = {
  logo,
  profile520,
  profile780,
  portfolioOg,
};

export const languageOptions = [
  { code: 'pt', query: 'pt-br', htmlLang: 'pt-BR', short: 'PT', label: 'Português', flag: flagBrazil },
  { code: 'en', query: 'en', htmlLang: 'en', short: 'EN', label: 'English', flag: flagUsa },
  { code: 'es', query: 'es', htmlLang: 'es', short: 'ES', label: 'Español', flag: flagSpain },
];

export const navItems = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'services', key: 'services' },
  { id: 'skill', key: 'skill' },
  { id: 'portfolio', key: 'portfolio' },
  { id: 'trajectory', key: 'trajectory' },
  { id: 'contact', key: 'contact' },
];

export const socialLinks = {
  github: 'https://github.com/Bergkley',
  instagram: 'https://www.instagram.com/bergkley?igsh=MWk2ZTE4a2FyeTczZA%3D%3D',
  linkedin: 'https://br.linkedin.com/in/bergkley-ferreira-brasil-008680245',
  email: 'bergkley@gmail.com',
  phone: '+55 (85) 98644-2147',
  phoneHref: '+5585986442147',
};

export const techMarqueeItems = [
  { label: 'HTML5', icon: 'bxl-html5', className: 'tech-marquee__item--html' },
  { label: 'CSS3', icon: 'bxl-css3', className: 'tech-marquee__item--css' },
  { label: 'JavaScript', icon: 'bxl-javascript', className: 'tech-marquee__item--javascript' },
  { label: 'React', icon: 'bxl-react', className: 'tech-marquee__item--react' },
  { label: 'Node.js', icon: 'bxl-nodejs', className: 'tech-marquee__item--node' },
  { label: 'TypeScript', icon: 'bxl-typescript', className: 'tech-marquee__item--typescript' },
  { label: 'PostgreSQL', icon: 'bxl-postgresql', className: 'tech-marquee__item--postgres' },
  { label: 'MongoDB', icon: 'bxl-mongodb', className: 'tech-marquee__item--mongodb' },
  { label: 'Git', icon: 'bxl-git', className: 'tech-marquee__item--git' },
  { label: 'GitHub', icon: 'bxl-github', className: 'tech-marquee__item--github' },
  { label: 'GitLab', icon: 'bxl-gitlab', className: 'tech-marquee__item--gitlab' },
  { label: 'Java', icon: 'bxl-java', className: 'tech-marquee__item--java' },
];

export const technologies = [
  { label: 'HTML5', icon: 'bxl-html5' },
  { label: 'CSS3', icon: 'bxl-css3' },
  { label: 'JavaScript', icon: 'bxl-javascript' },
  { label: 'TypeScript', icon: 'bxl-typescript' },
  { label: 'React', icon: 'bxl-react' },
  { label: 'Node.js', icon: 'bxl-nodejs' },
  { label: 'PostgreSQL', icon: 'bxl-postgresql' },
  { label: 'MongoDB', icon: 'bxl-mongodb' },
  { label: 'Git', icon: 'bxl-git' },
  { label: 'GitHub', icon: 'bxl-github' },
];

export const baseProjects = [
  {
    id: 'projeto-social',
    title: 'Projeto Social',
    category: 'frontend',
    image: projectSocial,
    alt: 'Tela do site institucional do Instituto Doando o que se Recebe',
    summary: 'Site institucional para apresentar a missão, atividades e canais de doação de uma ONG.',
    description:
      'Projeto criado para o Instituto Doando o que se Recebe, desenvolvido por alunos da EEEP Juarez Távora no curso de Redes de Computadores em 2023. A solução apresenta a instituição, suas ações sociais e canais de doação integrados.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    demo: 'https://instituto-doando-que-se-recebe.netlify.app/',
    source: 'https://github.com/Bergkley/projeto-social---vers-o-BETA',
  },
  {
    id: 'portfolio',
    title: 'Portfólio',
    category: 'frontend',
    image: projectPortfolio,
    alt: 'Tela do portfólio de Bergkley Ferreira Brasil',
    summary: 'Espaço digital para apresentação de projetos, habilidades e serviços de desenvolvimento.',
    description:
      'Criação do próprio portfólio como um ambiente estruturado para destacar habilidades técnicas, projetos pessoais e profissionais, serviços oferecidos e canais de contato.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    demo: 'https://portfolio-bergkley.netlify.app/',
    source: 'https://github.com/Bergkley/PORTFOLIO-BERGKLEY',
  },
  {
    id: 'canil',
    title: 'Projeto Canil',
    category: 'fullstack',
    image: projectCanil,
    alt: 'Interface do projeto Canil',
    summary: 'Aplicação prática para reforçar fundamentos de Node.js, TypeScript, HTML e CSS.',
    description:
      'Projeto desenvolvido durante estudos na B7Web, com foco em aplicar conceitos de Node.js, TypeScript, HTML e CSS em uma aplicação web organizada e funcional.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'TypeScript'],
    source: 'https://github.com/Bergkley/CURSOS/tree/master/B7WEB/NodeJs/M%C3%B3dulo%202',
  },
  {
    id: 'next-commerce',
    title: 'Next-Commerce',
    category: 'fullstack',
    image: projectNextCommerce,
    alt: 'Tela do projeto Next-Commerce',
    summary: 'Loja comercial criada para praticar Next.js, React, TypeScript e ferramentas modernas.',
    description:
      'Projeto de e-commerce desenvolvido para aplicar conceitos de Next.js com React, Prisma, Tailwind, Clerk, TypeScript e Vercel Postgres em um fluxo de loja comercial.',
    technologies: ['TypeScript', 'React', 'Next.js', 'Prisma'],
    demo: 'https://next-commerce-berg.netlify.app/',
    source: 'https://github.com/Bergkley/Next---Commerce',
  },
  {
    id: 'filmes',
    title: 'Projeto Filmes',
    category: 'frontend',
    image: projectFilmes,
    alt: 'Interface da aplicação de filmes',
    summary: 'Aplicação React que consome a API do TMDb para explorar informações sobre filmes.',
    description:
      'Aplicação web dinâmica construída com React para consumir a API The Movie Database, permitindo explorar informações de filmes em uma interface interativa.',
    technologies: ['React', 'API TMDb'],
    demo: 'https://projetos-filmes-bergkley.netlify.app/',
    source: 'https://github.com/Bergkley/Projeto-Filmes',
  },
  {
    id: 'api-restful',
    title: 'API RESTful',
    category: 'backend',
    image: projectApiRestful,
    alt: 'Imagem de capa do projeto API RESTful',
    summary: 'API para operações CRUD usando Node.js e MongoDB.',
    description:
      'Projeto back-end criado para praticar a construção de uma API RESTful com operações CRUD, integrando Node.js e MongoDB.',
    technologies: ['Node.js', 'MongoDB', 'REST'],
    source: 'https://github.com/Bergkley/BACK-END/tree/master/Projeto%205%20-%20API%20RESTFUL',
  },
  {
    id: 'crud-postgres',
    title: 'CRUD + PostgreSQL',
    category: 'backend',
    image: projectCrudPostgres,
    alt: 'Imagem de capa do projeto CRUD com PostgreSQL',
    summary: 'CRUD com Node.js, Express, TypeORM e PostgreSQL.',
    description:
      'Projeto criado para praticar operações CRUD com Node.js, Express, TypeORM e PostgreSQL, reforçando integração entre API e banco relacional.',
    technologies: ['Node.js', 'Express', 'TypeORM', 'PostgreSQL'],
    source: 'https://github.com/Bergkley/BACK-END/tree/master/Projeto%203%20-%20CRUD',
  },
  {
    id: 'api-cliente',
    title: 'API Cliente',
    category: 'backend',
    image: projectApiCliente,
    alt: 'Imagem de capa do projeto API Cliente com Node.js e TypeScript',
    summary: 'Back-end para cadastro de clientes com Node.js, Prisma, MongoDB e TypeScript.',
    description:
      'API desenvolvida para cadastro de clientes, usando Node.js, Prisma, MongoDB e TypeScript para organizar tipos, persistência e regras de negócio.',
    technologies: ['Node.js', 'TypeScript', 'Prisma', 'MongoDB'],
    source: 'https://github.com/Bergkley/BACK-END/tree/master/Projeto%204%20-%20API%20%20CLIENT%20BACK%20END',
  },
  {
    id: 'autenticacao',
    title: 'Sistema de Autenticação',
    category: 'backend',
    image: projectAutenticacao,
    alt: 'Imagem de capa do sistema de autenticação',
    summary: 'Back-end para autenticação simples usando Node.js.',
    description:
      'Projeto back-end criado para praticar os fundamentos de autenticação com Node.js, incluindo fluxo de criação e validação de acesso.',
    technologies: ['Node.js', 'Autenticação'],
    source:
      'https://github.com/Bergkley/BACK-END/tree/master/Projeto%201%20-%20Sistema%20de%20autentica%C3%A7%C3%A3o%20(%20simples)',
  },
  {
    id: 'solid-clean',
    title: 'SOLID + Clean Architecture',
    category: 'backend',
    image: projectSolidClean,
    alt: 'Imagem de capa do projeto SOLID e Clean Architecture',
    summary: 'Projeto para praticar SOLID e Clean Architecture em uma loja virtual.',
    description:
      'Projeto criado para aplicar conceitos de SOLID e Clean Architecture em uma loja virtual com criação e listagem de produtos, reforçando organização de camadas e responsabilidade de código.',
    technologies: ['Node.js', 'TypeScript', 'SOLID'],
    source: 'https://github.com/Bergkley/BACK-END/tree/master/Projeto%202%20-%20SOLID%20%2B%20Clean%20Architecture',
  },
];

const commonExperienceDates = [
  { datetime: '2024', period: { pt: '2024 - Presente', en: '2024 - Present', es: '2024 - Presente' } },
  { datetime: '2023-08', period: { pt: '08/2023 - Presente', en: '08/2023 - Present', es: '08/2023 - Presente' } },
  { datetime: '2021', period: { pt: '2021 - 2023', en: '2021 - 2023', es: '2021 - 2023' } },
];

export const translations = {
  pt: {
    meta: {
      title: 'Bergkley Ferreira Brasil | Desenvolvedor Full Stack',
      description:
        'Portfólio de Bergkley Ferreira Brasil, desenvolvedor full stack com projetos em Front-End, Back-End, Node.js, React, TypeScript e bancos de dados.',
      ogDescription: 'Projetos, habilidades e experiência em desenvolvimento web full stack.',
    },
    skipLink: 'Ir para o conteúdo principal',
    nav: {
      aria: 'Navegação principal',
      home: 'Início',
      about: 'Sobre',
      services: 'Serviços',
      skill: 'Habilidades',
      portfolio: 'Projetos',
      trajectory: 'Experiência',
      contact: 'Contato',
    },
    aria: {
      siteHeader: 'Cabeçalho do site',
      brand: 'Bergkley Ferreira Brasil, voltar ao início',
      selectLanguage: 'Selecionar idioma',
      mainActions: 'Ações principais',
      professionalSummary: 'Resumo profissional',
      profilePhoto: 'Foto de perfil de Bergkley Ferreira Brasil',
      values: 'Diferenciais profissionais',
      techMarquee: 'Tecnologias que uso',
      filterSkills: 'Filtrar habilidades',
      filterProjects: 'Filtrar projetos',
      techList: 'Lista de tecnologias',
      socialLinks: 'Redes sociais',
      closeProject: 'Fechar detalhes do projeto',
      modalTech: 'Tecnologias utilizadas',
      projectTech: 'Tecnologias do projeto',
      backToTop: 'Voltar ao topo',
    },
    theme: {
      useDark: 'Usar tema escuro',
      useLight: 'Usar tema claro',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    hero: {
      eyebrow: 'Olá, eu sou',
      title: 'Bergkley Ferreira Brasil',
      rolePrefix: 'Desenvolvedor',
      roles: ['Full Stack', 'Front-End', 'Back-End', 'Web'],
      description:
        'Crio interfaces responsivas, APIs robustas e experiências digitais objetivas para transformar ideias em produtos funcionais, acessíveis e bem construídos.',
      actions: {
        projects: 'Ver Projetos',
        contact: 'Entrar em Contato',
        resume: 'Baixar Currículo',
      },
      stats: [
        ['10+', 'Projetos'],
        ['Full Stack', 'Front-End e Back-End'],
        ['2023+', 'Prática em desenvolvimento'],
      ],
      profileAlt: 'Foto de Bergkley Ferreira Brasil',
    },
    about: {
      eyebrow: 'Sobre mim',
      title: 'Desenvolvimento com foco em clareza, performance e evolução constante.',
      paragraphs: [
        'Sou estudante de desenvolvimento full stack e atuo explorando tanto as camadas de interface quanto a lógica de servidor. Gosto de criar soluções funcionais, organizadas e fáceis de usar.',
        'No Front-End, trabalho com HTML, CSS, JavaScript e React para construir interfaces responsivas e acessíveis. No Back-End, venho aprofundando minha prática com Node.js, APIs, MySQL, PostgreSQL e MongoDB.',
        'Minha jornada é guiada por aprendizado contínuo, atenção a detalhes e vontade de transformar requisitos em experiências digitais consistentes.',
      ],
      values: [
        ['bx-layout', 'Interfaces objetivas', 'Layouts responsivos, legíveis e pensados para navegação simples.'],
        ['bx-server', 'APIs e dados', 'Back-ends com Node.js, persistência de dados e integração entre serviços.'],
        ['bx-brain', 'Aprendizado contínuo', 'Busca constante por novas tecnologias, boas práticas e código limpo.'],
      ],
    },
    services: {
      eyebrow: 'Serviços',
      title: 'O que posso entregar',
      items: [
        ['bx-code-alt', 'Front-End', 'Transformo layouts em interfaces responsivas, acessíveis e bem estruturadas com HTML, CSS, JavaScript e React.'],
        ['bx-git-branch', 'Análise de Sistemas', 'Organizo requisitos, modelo fluxos e proponho soluções que conectam necessidades de negócio a tecnologia.'],
        ['bx-data', 'Back-End', 'Desenvolvo APIs, regras de negócio e integrações com bancos de dados usando Node.js e ferramentas modernas.'],
      ],
    },
    skills: {
      eyebrow: 'Habilidades',
      title: 'Competências técnicas e comportamentais',
      filters: { all: 'Todos', frontend: 'Front-End', backend: 'Back-End', personal: 'Pessoais' },
      levels: { advanced: 'Avançado', intermediate: 'Intermediário', basic: 'Básico' },
      personalTitle: 'Habilidades Pessoais',
      personalSkills: ['Comunicação', 'Resolução de Problemas', 'Trabalho em Equipe', 'Criatividade', 'Liderança', 'Organização'],
    },
    portfolio: {
      eyebrow: 'Projetos em destaque',
      title: 'Soluções que mostram prática real',
      description:
        'Uma seleção de projetos front-end, back-end e full stack com links para código, demonstrações e detalhes técnicos.',
      filters: { all: 'Todos', frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      details: 'Detalhes',
      viewOnline: 'Ver online',
      code: 'Código',
      showMore: (count) => `Mostrar mais projetos (${count})`,
      accessProject: 'Acessar Projeto',
      sourceCode: 'Código Fonte',
      categories: { frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      projectOverrides: {},
    },
    experience: {
      eyebrow: 'Experiência',
      title: 'Trajetória acadêmica e profissional',
      items: [
        ['Educação', 'Análise e Desenvolvimento de Sistemas', 'Universidade Estácio de Sá', commonExperienceDates[0]],
        ['Experiência', 'Desenvolvedor Full Stack', 'G4Flex', commonExperienceDates[1]],
        ['Educação', 'Ensino Médio Técnico', 'Redes de Computadores', commonExperienceDates[2]],
      ],
    },
    technologies: {
      eyebrow: 'Tecnologias',
      title: 'Ferramentas que uso para construir',
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos construir algo bem feito?',
      description: 'Estou aberto a oportunidades, colaborações e conversas sobre desenvolvimento web.',
      labels: { name: 'Nome', email: 'E-mail', subject: 'Assunto', message: 'Mensagem' },
      placeholders: {
        name: 'Seu nome',
        email: 'seuemail@exemplo.com',
        subject: 'Como posso ajudar?',
        message: 'Conte um pouco sobre o projeto ou oportunidade',
      },
      submit: 'Enviar Mensagem',
      sending: 'Enviando sua mensagem...',
      sendingButton: 'Enviando',
      success: 'Mensagem enviada com sucesso. Obrigado pelo contato!',
      error: 'Não foi possível enviar agora. Você também pode usar o e-mail ao lado.',
      submitError: 'Falha ao enviar o formulário.',
      resumeSubject: 'Solicitação de currículo',
      resumeMessage: 'Olá, Bergkley. Gostaria de receber seu currículo e conversar sobre uma oportunidade.',
    },
    footer: '© 2026 Bergkley Ferreira Brasil. Todos os direitos reservados.',
  },
  en: {
    meta: {
      title: 'Bergkley Ferreira Brasil | Full Stack Developer',
      description:
        'Portfolio of Bergkley Ferreira Brasil, a full stack developer with projects in Front-End, Back-End, Node.js, React, TypeScript and databases.',
      ogDescription: 'Projects, skills and experience in full stack web development.',
    },
    skipLink: 'Skip to main content',
    nav: {
      aria: 'Primary navigation',
      home: 'Home',
      about: 'About',
      services: 'Services',
      skill: 'Skills',
      portfolio: 'Projects',
      trajectory: 'Experience',
      contact: 'Contact',
    },
    aria: {
      siteHeader: 'Site header',
      brand: 'Bergkley Ferreira Brasil, back to home',
      selectLanguage: 'Select language',
      mainActions: 'Main actions',
      professionalSummary: 'Professional summary',
      profilePhoto: 'Profile photo of Bergkley Ferreira Brasil',
      values: 'Professional strengths',
      techMarquee: 'Technologies I use',
      filterSkills: 'Filter skills',
      filterProjects: 'Filter projects',
      techList: 'Technology list',
      socialLinks: 'Social links',
      closeProject: 'Close project details',
      modalTech: 'Technologies used',
      projectTech: 'Project technologies',
      backToTop: 'Back to top',
    },
    theme: {
      useDark: 'Use dark theme',
      useLight: 'Use light theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Hello, I am',
      title: 'Bergkley Ferreira Brasil',
      rolePrefix: 'Developer',
      roles: ['Full Stack', 'Front-End', 'Back-End', 'Web'],
      description:
        'I build responsive interfaces, robust APIs and clear digital experiences that turn ideas into functional, accessible and well-crafted products.',
      actions: {
        projects: 'View Projects',
        contact: 'Get in Touch',
        resume: 'Download Resume',
      },
      stats: [
        ['10+', 'Projects'],
        ['Full Stack', 'Front-End and Back-End'],
        ['2023+', 'Development practice'],
      ],
      profileAlt: 'Photo of Bergkley Ferreira Brasil',
    },
    about: {
      eyebrow: 'About me',
      title: 'Development focused on clarity, performance and continuous growth.',
      paragraphs: [
        'I am a full stack development student working across both interface layers and server logic. I enjoy creating functional, organized and easy-to-use solutions.',
        'On the Front-End, I work with HTML, CSS, JavaScript and React to build responsive and accessible interfaces. On the Back-End, I have been deepening my practice with Node.js, APIs, MySQL, PostgreSQL and MongoDB.',
        'My journey is guided by continuous learning, attention to detail and the desire to turn requirements into consistent digital experiences.',
      ],
      values: [
        ['bx-layout', 'Clear interfaces', 'Responsive, readable layouts designed for simple navigation.'],
        ['bx-server', 'APIs and data', 'Back-ends with Node.js, data persistence and service integration.'],
        ['bx-brain', 'Continuous learning', 'Constant search for new technologies, best practices and clean code.'],
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'What I can deliver',
      items: [
        ['bx-code-alt', 'Front-End', 'I turn layouts into responsive, accessible and well-structured interfaces with HTML, CSS, JavaScript and React.'],
        ['bx-git-branch', 'Systems Analysis', 'I organize requirements, model flows and propose solutions that connect business needs to technology.'],
        ['bx-data', 'Back-End', 'I develop APIs, business rules and database integrations using Node.js and modern tools.'],
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical and soft skills',
      filters: { all: 'All', frontend: 'Front-End', backend: 'Back-End', personal: 'Soft Skills' },
      levels: { advanced: 'Advanced', intermediate: 'Intermediate', basic: 'Basic' },
      personalTitle: 'Soft Skills',
      personalSkills: ['Communication', 'Problem Solving', 'Teamwork', 'Creativity', 'Leadership', 'Organization'],
    },
    portfolio: {
      eyebrow: 'Featured projects',
      title: 'Solutions that show real practice',
      description:
        'A selection of front-end, back-end and full stack projects with links to code, demos and technical details.',
      filters: { all: 'All', frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      details: 'Details',
      viewOnline: 'View live',
      code: 'Code',
      showMore: (count) => `Show more projects (${count})`,
      accessProject: 'Open Project',
      sourceCode: 'Source Code',
      categories: { frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      projectOverrides: {
        'projeto-social': {
          title: 'Social Project',
          alt: 'Institutional website screen for Instituto Doando o que se Recebe',
          summary: "Institutional website to present an NGO's mission, activities and donation channels.",
          description:
            'Project created for Instituto Doando o que se Recebe by students from EEEP Juarez Tavora in the Computer Networks course in 2023. The solution presents the institution, its social actions and integrated donation channels.',
        },
        portfolio: {
          title: 'Portfolio',
          alt: 'Bergkley Ferreira Brasil portfolio screen',
          summary: 'Digital space to present projects, skills and development services.',
          description:
            'Creation of my own portfolio as a structured space to highlight technical skills, personal and professional projects, offered services and contact channels.',
        },
        canil: {
          title: 'Kennel Project',
          alt: 'Kennel project interface',
          summary: 'Practical application to reinforce Node.js, TypeScript, HTML and CSS fundamentals.',
          description:
            'Project developed during B7Web studies, focused on applying Node.js, TypeScript, HTML and CSS concepts in an organized and functional web application.',
        },
        'next-commerce': {
          summary: 'Commercial store created to practice Next.js, React, TypeScript and modern tools.',
          description:
            'E-commerce project developed to apply Next.js with React, Prisma, Tailwind, Clerk, TypeScript and Vercel Postgres concepts in a commercial store flow.',
        },
        filmes: {
          title: 'Movies Project',
          alt: 'Movies application interface',
          summary: 'React application that consumes the TMDb API to explore movie information.',
          description:
            'Dynamic web application built with React to consume The Movie Database API, allowing users to explore movie information in an interactive interface.',
        },
        'api-restful': {
          title: 'RESTful API',
          alt: 'RESTful API project cover image',
          summary: 'CRUD API using Node.js and MongoDB.',
          description: 'Back-end project created to practice building a RESTful API with CRUD operations, integrating Node.js and MongoDB.',
        },
        'crud-postgres': {
          summary: 'CRUD with Node.js, Express, TypeORM and PostgreSQL.',
          description:
            'Project created to practice CRUD operations with Node.js, Express, TypeORM and PostgreSQL, reinforcing integration between API and relational database.',
        },
        'api-cliente': {
          title: 'Client API',
          alt: 'Client API project cover with Node.js and TypeScript',
          summary: 'Back-end for client registration with Node.js, Prisma, MongoDB and TypeScript.',
          description:
            'API developed for client registration, using Node.js, Prisma, MongoDB and TypeScript to organize types, persistence and business rules.',
        },
        autenticacao: {
          title: 'Authentication System',
          alt: 'Authentication system cover image',
          summary: 'Simple authentication back-end using Node.js.',
          description:
            'Back-end project created to practice authentication fundamentals with Node.js, including access creation and validation flow.',
        },
        'solid-clean': {
          alt: 'SOLID and Clean Architecture project cover image',
          summary: 'Project to practice SOLID and Clean Architecture in a virtual store.',
          description:
            'Project created to apply SOLID and Clean Architecture concepts in a virtual store with product creation and listing, reinforcing layer organization and code responsibility.',
        },
      },
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Academic and professional journey',
      items: [
        ['Education', 'Systems Analysis and Development', 'Estácio de Sá University', commonExperienceDates[0]],
        ['Experience', 'Full Stack Developer', 'G4Flex', commonExperienceDates[1]],
        ['Education', 'Technical High School', 'Computer Networks', commonExperienceDates[2]],
      ],
    },
    technologies: {
      eyebrow: 'Technologies',
      title: 'Tools I use to build',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Shall we build something well made?',
      description: 'I am open to opportunities, collaborations and conversations about web development.',
      labels: { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' },
      placeholders: {
        name: 'Your name',
        email: 'you@example.com',
        subject: 'How can I help?',
        message: 'Tell me a bit about the project or opportunity',
      },
      submit: 'Send Message',
      sending: 'Sending your message...',
      sendingButton: 'Sending',
      success: 'Message sent successfully. Thanks for reaching out!',
      error: 'It was not possible to send it now. You can also use the email on the side.',
      submitError: 'Failed to submit the form.',
      resumeSubject: 'Resume request',
      resumeMessage: 'Hello, Bergkley. I would like to receive your resume and talk about an opportunity.',
    },
    footer: '© 2026 Bergkley Ferreira Brasil. All rights reserved.',
  },
  es: {
    meta: {
      title: 'Bergkley Ferreira Brasil | Desarrollador Full Stack',
      description:
        'Portafolio de Bergkley Ferreira Brasil, desarrollador full stack con proyectos en Front-End, Back-End, Node.js, React, TypeScript y bases de datos.',
      ogDescription: 'Proyectos, habilidades y experiencia en desarrollo web full stack.',
    },
    skipLink: 'Ir al contenido principal',
    nav: {
      aria: 'Navegación principal',
      home: 'Inicio',
      about: 'Sobre mí',
      services: 'Servicios',
      skill: 'Habilidades',
      portfolio: 'Proyectos',
      trajectory: 'Experiencia',
      contact: 'Contacto',
    },
    aria: {
      siteHeader: 'Encabezado del sitio',
      brand: 'Bergkley Ferreira Brasil, volver al inicio',
      selectLanguage: 'Seleccionar idioma',
      mainActions: 'Acciones principales',
      professionalSummary: 'Resumen profesional',
      profilePhoto: 'Foto de perfil de Bergkley Ferreira Brasil',
      values: 'Diferenciales profesionales',
      techMarquee: 'Tecnologías que uso',
      filterSkills: 'Filtrar habilidades',
      filterProjects: 'Filtrar proyectos',
      techList: 'Lista de tecnologías',
      socialLinks: 'Redes sociales',
      closeProject: 'Cerrar detalles del proyecto',
      modalTech: 'Tecnologías utilizadas',
      projectTech: 'Tecnologías del proyecto',
      backToTop: 'Volver al inicio',
    },
    theme: {
      useDark: 'Usar tema oscuro',
      useLight: 'Usar tema claro',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      eyebrow: 'Hola, soy',
      title: 'Bergkley Ferreira Brasil',
      rolePrefix: 'Desarrollador',
      roles: ['Full Stack', 'Front-End', 'Back-End', 'Web'],
      description:
        'Creo interfaces responsivas, APIs robustas y experiencias digitales claras para transformar ideas en productos funcionales, accesibles y bien construidos.',
      actions: {
        projects: 'Ver Proyectos',
        contact: 'Entrar en Contacto',
        resume: 'Descargar CV',
      },
      stats: [
        ['10+', 'Proyectos'],
        ['Full Stack', 'Front-End y Back-End'],
        ['2023+', 'Práctica en desarrollo'],
      ],
      profileAlt: 'Foto de Bergkley Ferreira Brasil',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Desarrollo con foco en claridad, rendimiento y evolución constante.',
      paragraphs: [
        'Soy estudiante de desarrollo full stack y trabajo explorando tanto las capas de interfaz como la lógica de servidor. Me gusta crear soluciones funcionales, organizadas y fáciles de usar.',
        'En Front-End, trabajo con HTML, CSS, JavaScript y React para construir interfaces responsivas y accesibles. En Back-End, he profundizado mi práctica con Node.js, APIs, MySQL, PostgreSQL y MongoDB.',
        'Mi camino está guiado por el aprendizaje continuo, la atención al detalle y la voluntad de transformar requisitos en experiencias digitales consistentes.',
      ],
      values: [
        ['bx-layout', 'Interfaces claras', 'Layouts responsivos, legibles y pensados para una navegación simple.'],
        ['bx-server', 'APIs y datos', 'Back-ends con Node.js, persistencia de datos e integración entre servicios.'],
        ['bx-brain', 'Aprendizaje continuo', 'Búsqueda constante de nuevas tecnologías, buenas prácticas y código limpio.'],
      ],
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Lo que puedo entregar',
      items: [
        ['bx-code-alt', 'Front-End', 'Transformo layouts en interfaces responsivas, accesibles y bien estructuradas con HTML, CSS, JavaScript y React.'],
        ['bx-git-branch', 'Análisis de Sistemas', 'Organizo requisitos, modelo flujos y propongo soluciones que conectan necesidades de negocio con tecnología.'],
        ['bx-data', 'Back-End', 'Desarrollo APIs, reglas de negocio e integraciones con bases de datos usando Node.js y herramientas modernas.'],
      ],
    },
    skills: {
      eyebrow: 'Habilidades',
      title: 'Competencias técnicas y personales',
      filters: { all: 'Todas', frontend: 'Front-End', backend: 'Back-End', personal: 'Personales' },
      levels: { advanced: 'Avanzado', intermediate: 'Intermedio', basic: 'Básico' },
      personalTitle: 'Habilidades Personales',
      personalSkills: ['Comunicación', 'Resolución de Problemas', 'Trabajo en Equipo', 'Creatividad', 'Liderazgo', 'Organización'],
    },
    portfolio: {
      eyebrow: 'Proyectos destacados',
      title: 'Soluciones que muestran práctica real',
      description:
        'Una selección de proyectos front-end, back-end y full stack con enlaces a código, demos y detalles técnicos.',
      filters: { all: 'Todos', frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      details: 'Detalles',
      viewOnline: 'Ver online',
      code: 'Código',
      showMore: (count) => `Mostrar más proyectos (${count})`,
      accessProject: 'Abrir Proyecto',
      sourceCode: 'Código Fuente',
      categories: { frontend: 'Front-End', backend: 'Back-End', fullstack: 'Full Stack' },
      projectOverrides: {
        'projeto-social': {
          title: 'Proyecto Social',
          alt: 'Pantalla del sitio institucional del Instituto Doando o que se Recebe',
          summary: 'Sitio institucional para presentar la misión, actividades y canales de donación de una ONG.',
          description:
            'Proyecto creado para el Instituto Doando o que se Recebe, desarrollado por estudiantes de la EEEP Juarez Tavora en el curso de Redes de Computadores en 2023. La solución presenta la institución, sus acciones sociales y canales de donación integrados.',
        },
        portfolio: {
          title: 'Portafolio',
          alt: 'Pantalla del portafolio de Bergkley Ferreira Brasil',
          summary: 'Espacio digital para presentar proyectos, habilidades y servicios de desarrollo.',
          description:
            'Creación de mi propio portafolio como un espacio estructurado para destacar habilidades técnicas, proyectos personales y profesionales, servicios ofrecidos y canales de contacto.',
        },
        canil: {
          title: 'Proyecto Canil',
          alt: 'Interfaz del proyecto Canil',
          summary: 'Aplicación práctica para reforzar fundamentos de Node.js, TypeScript, HTML y CSS.',
          description:
            'Proyecto desarrollado durante estudios en B7Web, enfocado en aplicar conceptos de Node.js, TypeScript, HTML y CSS en una aplicación web organizada y funcional.',
        },
        'next-commerce': {
          summary: 'Tienda comercial creada para practicar Next.js, React, TypeScript y herramientas modernas.',
          description:
            'Proyecto de e-commerce desarrollado para aplicar conceptos de Next.js con React, Prisma, Tailwind, Clerk, TypeScript y Vercel Postgres en un flujo de tienda comercial.',
        },
        filmes: {
          title: 'Proyecto Películas',
          alt: 'Interfaz de la aplicación de películas',
          summary: 'Aplicación React que consume la API de TMDb para explorar información sobre películas.',
          description:
            'Aplicación web dinámica construida con React para consumir la API The Movie Database, permitiendo explorar información de películas en una interfaz interactiva.',
        },
        'api-restful': {
          title: 'API RESTful',
          alt: 'Imagen de portada del proyecto API RESTful',
          summary: 'API para operaciones CRUD usando Node.js y MongoDB.',
          description:
            'Proyecto back-end creado para practicar la construcción de una API RESTful con operaciones CRUD, integrando Node.js y MongoDB.',
        },
        'crud-postgres': {
          summary: 'CRUD con Node.js, Express, TypeORM y PostgreSQL.',
          description:
            'Proyecto creado para practicar operaciones CRUD con Node.js, Express, TypeORM y PostgreSQL, reforzando la integración entre API y base de datos relacional.',
        },
        'api-cliente': {
          title: 'API Cliente',
          alt: 'Imagen de portada del proyecto API Cliente con Node.js y TypeScript',
          summary: 'Back-end para registro de clientes con Node.js, Prisma, MongoDB y TypeScript.',
          description:
            'API desarrollada para registro de clientes, usando Node.js, Prisma, MongoDB y TypeScript para organizar tipos, persistencia y reglas de negocio.',
        },
        autenticacao: {
          title: 'Sistema de Autenticación',
          alt: 'Imagen de portada del sistema de autenticación',
          summary: 'Back-end para autenticación simple usando Node.js.',
          description:
            'Proyecto back-end creado para practicar los fundamentos de autenticación con Node.js, incluyendo flujo de creación y validación de acceso.',
        },
        'solid-clean': {
          alt: 'Imagen de portada del proyecto SOLID y Clean Architecture',
          summary: 'Proyecto para practicar SOLID y Clean Architecture en una tienda virtual.',
          description:
            'Proyecto creado para aplicar conceptos de SOLID y Clean Architecture en una tienda virtual con creación y listado de productos, reforzando organización de capas y responsabilidad del código.',
        },
      },
    },
    experience: {
      eyebrow: 'Experiencia',
      title: 'Trayectoria académica y profesional',
      items: [
        ['Educación', 'Análisis y Desarrollo de Sistemas', 'Universidad Estácio de Sá', commonExperienceDates[0]],
        ['Experiencia', 'Desarrollador Full Stack', 'G4Flex', commonExperienceDates[1]],
        ['Educación', 'Educación Secundaria Técnica', 'Redes de Computadores', commonExperienceDates[2]],
      ],
    },
    technologies: {
      eyebrow: 'Tecnologías',
      title: 'Herramientas que uso para construir',
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Construimos algo bien hecho?',
      description: 'Estoy abierto a oportunidades, colaboraciones y conversaciones sobre desarrollo web.',
      labels: { name: 'Nombre', email: 'Email', subject: 'Asunto', message: 'Mensaje' },
      placeholders: {
        name: 'Tu nombre',
        email: 'tuemail@ejemplo.com',
        subject: '¿Cómo puedo ayudar?',
        message: 'Cuéntame un poco sobre el proyecto u oportunidad',
      },
      submit: 'Enviar Mensaje',
      sending: 'Enviando tu mensaje...',
      sendingButton: 'Enviando',
      success: 'Mensaje enviado con éxito. ¡Gracias por el contacto!',
      error: 'No fue posible enviarlo ahora. También puedes usar el email al lado.',
      submitError: 'Error al enviar el formulario.',
      resumeSubject: 'Solicitud de currículum',
      resumeMessage: 'Hola, Bergkley. Me gustaría recibir tu currículum y hablar sobre una oportunidad.',
    },
    footer: '© 2026 Bergkley Ferreira Brasil. Todos los derechos reservados.',
  },
};

export const filterOrder = ['all', 'frontend', 'backend', 'personal'];
export const projectFilterOrder = ['all', 'frontend', 'backend', 'fullstack'];

export function getProjects(copy) {
  return baseProjects.map((project) => ({
    ...project,
    ...(copy.portfolio.projectOverrides[project.id] || {}),
    categoryLabel: copy.portfolio.categories[project.category],
  }));
}
