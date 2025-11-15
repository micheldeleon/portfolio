(() => {
  const $ = (selector) => document.querySelector(selector);

  const typedMessage = 'IT Analyst student behind mdr-dev.com, creating practical solutions, intuitive interfaces, and reliable workflows focused on clarity, value, and trust.';
  const typeSpeed = 55;

  const initTypewriter = () => {
    const typedTextElement = $('#typedText');
    if (!typedTextElement) return;
    let charIndex = 0;
    const typeLoop = () => {
      if (charIndex <= typedMessage.length) {
        typedTextElement.textContent = typedMessage.slice(0, charIndex);
        charIndex += 1;
        setTimeout(typeLoop, typeSpeed);
      }
    };
    typeLoop();
  };

  const initFadeObserver = () => {
    const sections = document.querySelectorAll('.fade-section');
    if (!sections.length) return;

    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('fade-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    sections.forEach((section) => observer.observe(section));
  };

  const initMenu = () => {
    const menuToggle = $('#menuToggle');
    const mobileMenu = $('#mobileMenu');
    if (!menuToggle) return;
    menuToggle.addEventListener('click', () => {
      mobileMenu?.classList.toggle('hidden');
    });
    mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => mobileMenu.classList.add('hidden')));
  };

  const updateYearStamp = () => {
    const yearElement = $('#year');
    if (yearElement) yearElement.textContent = new Date().getFullYear();
  };

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };

  const details = [
    { label: 'Location', value: 'Montevideo, Uruguay' },
    { label: 'Email', value: 'micheldeleonrem@gmail.com', link: 'mailto:micheldeleonrem@gmail.com' },
    { label: 'Site', value: 'mdr-dev.com', link: 'https://mdr-dev.com' },
    { label: 'Date of birth', value: '11/11/2002' }
  ];

  const education = [
    {
      title: 'IT Analyst - Universidad ORT Uruguay',
      period: '2023 - Present',
      detail: 'Software development, systems analysis, and collaborative projects.'
    },
    {
      title: 'Cybersecurity (Elective) - Universidad ORT Uruguay',
      period: 'Current',
      detail: 'Threat modeling, secure coding, and Capture The Flag practices.'
    }
  ];

  const languages = [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'A2 (Basic)' }
  ];

  const hobbies = [
    'Playing computer games and strategy titles',
    'Physical training and wellness routines',
    'Coding personal side projects',
    'Capture The Flag',
    'Learning Japanese'
  ];

  const skillGroups = [
    { title: 'Languages', tag: '#Code', items: ['Java', 'C#', 'JavaScript', 'TypeScript'] },
    { title: 'Frameworks', tag: '#Frameworks', items: ['Spring Boot', 'ASP.NET Core', 'React'] },
    { title: 'Databases', tag: '#Data', items: ['SQL Server', 'MySQL'] },
    {
      title: 'Concepts & Tools',
      tag: '#Craft',
      items: ['REST APIs', 'Layered & Hexagonal Architecture', 'Agile (Scrum/Kanban)', 'Git', 'Swagger', 'Postman', 'Software Design Patterns', 'Requirements Engineering']
    }
  ];
  const technologies = [
    { name: 'Java', logo: 'assets/logos/java.svg' },
    { name: 'C#', logo: 'assets/logos/csharp.svg' },
    { name: 'JavaScript', logo: 'assets/logos/javascript.svg' },
    { name: 'TypeScript', logo: 'assets/logos/typescript.svg' },
    { name: 'Spring Boot', logo: 'assets/logos/spring.svg' },
    { name: 'ASP.NET Core', logo: 'assets/logos/dotnet.svg' },
    { name: 'React', logo: 'assets/logos/react.svg' },
    { name: 'SQL Server', logo: 'assets/logos/sqlserver.svg' },
    { name: 'MySQL', logo: 'assets/logos/mysql.svg' },
    { name: 'Git', logo: 'assets/logos/git.svg' },
    { name: 'Swagger', logo: 'assets/logos/swagger.svg' },
    { name: 'Postman', logo: 'assets/logos/postman.svg' }
  ];
  const projects = [
    {
      number: '01',
      title: 'Integrative Tournament System',
      description: '2025 full-stack build with Spring Boot APIs, React TypeScript UI, and Scrum/Kanban delivery for tournament operations.',
      status: 'In progress',
      linkLabel: 'GitHub board',
      url: 'https://github.com/micheldeleon'
    },
    {
      number: '02',
      title: 'Airline Routing System',
      description: 'Java algorithms project that optimizes airline routes using graph search, heuristics, and clean architecture patterns.',
      status: '2024 · Academic',
      linkLabel: 'See on GitHub',
      url: 'https://github.com/micheldeleon/proyecto-algoritmia-aerolineas-universidad'
    },
    {
      number: '03',
      title: 'Poker Game Simulator',
      description: '2024 desktop experience powered by GUI components, OOP patterns, and clean Java code hosted on GitHub.',
      status: '2024 · Complete',
      linkLabel: 'GitHub prototype',
      url: 'https://github.com/micheldeleon/dda-1-ort'
    },
    {
      number: '04',
      title: 'Library Management System',
      description: 'C# and ASP.NET Core platform executing CRUD operations with SQL Server, authentication, and reporting.',
      status: '2023 · Academic',
      linkLabel: 'View modules',
      url: 'https://github.com/micheldeleon'
    }
  ];

  const experiences = [
    {
      period: '2025 - Present',
      label: 'Integrative project',
      title: 'Tournament Management System',
      location: 'Spring Boot / React TypeScript',
      description: 'Designing APIs, leading Scrum ceremonies, and aligning UX with secure back-end workflows.'
    },
    {
      period: '2022 - Present',
      label: 'Work',
      title: 'Supervisor & Cashier - Supermarket',
      location: 'Montevideo retail operations',
      description: 'Current role overseeing cash management, team schedules, and customer service while studying.'
    },
    {
      period: '2024',
      label: 'Academic',
      title: 'Airline Routing System',
      location: 'Java / Graph & greedy strategies',
      description: 'Developed flight scheduling and route optimization logic published on GitHub.'
    },
    {
      period: '2024',
      label: 'Academic',
      title: 'Poker Game GUI',
      location: 'Java / Clean code',
      description: 'Built OOP-based poker mechanics with user-friendly desktop interface; code shared on GitHub.'
    },
    {
      period: '2023',
      label: 'University',
      title: 'Library Management System',
      location: 'C# / ASP.NET Core / SQL Server',
      description: 'Implemented CRUD, reporting, and authentication for academic staff.'
    }
  ];

  const renderDetailPairs = () => {
    const container = $('#detailsList');
    if (!container) return;
    container.innerHTML = '';
    details.forEach(({ label, value, link }) => {
      const wrapper = createElement('div');
      const labelElement = createElement('span', '', label);
      const valueElement = link
        ? createElement('a', 'text-matrix', value)
        : createElement('span', '', value);
      if (link) valueElement.href = link;
      wrapper.append(labelElement, valueElement);
      container.appendChild(wrapper);
    });
  };

  const renderEducation = () => {
    const list = $('#educationList');
    if (!list) return;
    list.innerHTML = '';
    education.forEach(({ title, period, detail }) => {
      const item = createElement('li', 'panel section-card');
      const heading = createElement('h4', 'text-lg font-semibold mb-1', title);
      const time = createElement('p', 'text-white/50 text-sm mb-2', period);
      const desc = createElement('p', 'text-white/70 text-sm', detail);
      item.append(heading, time, desc);
      list.appendChild(item);
    });
  };

  const renderSimpleList = (containerId, items) => {
    const list = document.getElementById(containerId);
    if (!list) return;
    list.innerHTML = '';
    items.forEach((item) => {
      if (typeof item === 'string') {
        const li = createElement('li', 'text-white/70 text-sm flex items-start gap-2');
        const bullet = createElement('span', 'h-2 w-2 rounded-full bg-matrix mt-1');
        const text = createElement('span', '', item);
        li.append(bullet, text);
        list.appendChild(li);
      } else {
        const li = createElement('li', 'flex justify-between text-white/70 text-sm');
        li.append(createElement('span', '', item.name), createElement('span', 'text-white/50', item.level));
        list.appendChild(li);
      }
    });
  };

  const renderSkills = () => {
    const grid = $('#skillsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    skillGroups.forEach((group) => {
      const card = createElement('article', 'panel section-card');
      const tag = createElement('p', 'text-white/60 text-xs font-mono mb-2', group.tag);
      const title = createElement('h3', 'text-xl font-semibold mb-3', group.title);
      const list = createElement('ul', 'space-y-2 text-white/70 text-sm');
      group.items.forEach((itemText) => {
        const li = createElement('li', 'flex items-center gap-2');
        const dot = createElement('span', 'h-1.5 w-1.5 rounded-full bg-matrix');
        const text = createElement('span', '', itemText);
        li.append(dot, text);
        list.appendChild(li);
      });
      card.append(tag, title, list);
      grid.appendChild(card);
    });
  };
  const renderTechCarousel = () => {
    const track = $('#techTrack');
    if (!track) return;
    track.innerHTML = '';
    const sequence = [...technologies, ...technologies];
    sequence.forEach((tech) => {
      const card = createElement('div', 'tech-card');
      card.setAttribute('role', 'listitem');
      const img = document.createElement('img');
      img.src = tech.logo;
      img.alt = tech.name;
      img.loading = 'lazy';
      img.decoding = 'async';
      const label = createElement('span', '', tech.name);
      card.append(img, label);
      track.appendChild(card);
    });
  };

  const renderProjects = () => {
    const grid = $('#projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    projects.forEach((project) => {
      const card = createElement('article', 'panel section-card overflow-hidden group');
      const number = createElement('p', 'text-xs font-mono text-matrix mb-2', project.number);
      const title = createElement('h3', 'text-2xl font-semibold mb-3', project.title);
      const description = createElement('p', 'text-white/70 mb-6', project.description);
      const footer = createElement('div', 'flex items-center justify-between text-sm');
      const status = createElement('span', 'text-white/50', `Status: ${project.status}`);
      const link = createElement('a', 'text-matrix font-medium hover:underline', project.linkLabel);
      link.href = project.url;
      footer.append(status, link);
      card.append(number, title, description, footer);
      grid.appendChild(card);
    });
  };

  const renderExperience = () => {
    const container = $('#experienceTimeline');
    if (!container) return;
    container.innerHTML = '';
    experiences.forEach((exp) => {
      const card = createElement('article', 'panel section-card timeline-entry');
      const node = createElement('span', 'timeline-node');
      card.appendChild(node);
      const meta = createElement('div', 'flex items-center justify-between text-sm text-white/50 mb-2');
      meta.append(createElement('span', '', exp.period), createElement('span', '', exp.label));
      const title = createElement('h3', 'text-2xl font-semibold mb-2', exp.title);
      const location = createElement('p', 'text-white/60 text-sm mb-2', exp.location);
      const description = createElement('p', 'text-white/70', exp.description);
      card.append(meta, title, location, description);
      container.appendChild(card);
    });
  };

  const init = () => {
    initTypewriter();
    initFadeObserver();
    initMenu();
    updateYearStamp();
    renderDetailPairs();
    renderEducation();
    renderSimpleList('languagesList', languages);
    renderSimpleList('hobbiesList', hobbies);
    renderSkills();
    renderTechCarousel();
    renderProjects();
    renderExperience();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
