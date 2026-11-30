export type Lang = 'es' | 'en' | 'ca';

// Idiomas disponibles, en el orden en que salen en el selector.
export const languages: { code: Lang; label: string }[] = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'ca', label: 'Català' },
];

export interface Content {
  htmlLang: string;
  title: string;
  description: string;
  nav: { about: string; skills: string; project: string; stories: string; experience: string; contact: string };
  hero: { role: string; tagline: string; location: string; status: string; contactCta: string; projectCta: string; photoAlt: string };
  about: { heading: string; text: string; traits: { title: string; text: string }[] };
  skills: { heading: string; groups: Record<'backend' | 'frontend' | 'tools', string>; ai: string };
  project: {
    heading: string;
    title: string;
    text: string;
    videoTitle: string;
    highlightsHeading: string;
    highlights: string[];
    stack: string[];
    privacy: string;
  };
  stories: { heading: string; intro: string; items: { title: string; problem: string; solution: string }[]; problemLabel: string; solutionLabel: string };
  experience: {
    heading: string;
    jobsHeading: string;
    jobs: { role: string; company: string; period: string; text: string }[];
    educationHeading: string;
    education: { title: string; school: string; period: string }[];
    languagesHeading: string;
    languages: { name: string; level: string }[];
  };
  contact: { heading: string; text: string; availability: string; emailLabel: string; githubLabel: string; linkedinLabel: string };
  footer: string;
}

const es: Content = {
  htmlLang: 'es',
  title: 'Nacho Gallardo · Desarrollador Full Stack',
  description:
    'Desarrollador full stack con iniciativa y muchas ganas de trabajar, aprender y crecer. Java, Spring Boot, TypeScript y React Native.',
  nav: {
    about: 'Sobre mí',
    skills: 'Tecnologías',
    project: 'Proyecto',
    stories: 'Problemas resueltos',
    experience: 'Trayectoria',
    contact: 'Contacto',
  },
  hero: {
    role: 'Desarrollador Full Stack',
    tagline:
      'Con mucha iniciativa y ganas de trabajar, aprender y crecer. Construyo aplicaciones completas, del backend a la app móvil y a la web, y compruebo que funcionan de verdad.',
    location: 'Terrassa, Barcelona',
    status: '¡Abierto a nuevas oportunidades!',
    contactCta: 'Hablemos',
    projectCta: 'Ver mi proyecto',
    photoAlt: 'Retrato de Nacho Gallardo',
  },
  about: {
    heading: 'Sobre mí',
    text: 'Soy desarrollador full stack y trabajo en una startup desde octubre de 2025. Me gusta mucho trabajar y aprender: además de mi jornada, dedico mi tiempo libre a proyectos personales con los que sigo creciendo. Disfruto del trabajo en equipo, de la buena comunicación y de ayudar a los demás. Busco un equipo en el que aportar y seguir mejorando.',
    traits: [
      {
        title: 'Ganas de trabajar',
        text: 'Me implico de verdad en lo que hago: doy el máximo en mi jornada, me quedo el tiempo necesario cuando el equipo me necesita y dedico mi tiempo libre a mis proyectos personales.',
      },
      {
        title: 'Aprender de cada error',
        text: 'Sé que no lo sé todo, y por eso aprendo cada día. Los errores son parte del camino: los analizo, los corrijo y me sirven para ganar experiencia.',
      },
      {
        title: 'Trabajo en equipo',
        text: 'Me gusta colaborar, comunicarme con claridad y ayudar a mis compañeros. Creo que un buen ambiente y el compañerismo mejoran el resultado de todos.',
      },
      {
        title: 'Iniciativa',
        text: 'Si algo falta o no funciona, lo analizo y propongo una solución sin esperar a que me lo pidan.',
      },
    ],
  },
  skills: {
    heading: 'Tecnologías',
    groups: {
      backend: 'Backend y datos',
      frontend: 'Frontend y móvil',
      tools: 'Herramientas y práctica',
    },
    ai: 'Soy partidario de la IA: me ayuda a encontrar soluciones adaptadas a cada proyecto, a comparar distintas opciones y, aportando mi criterio y mi conocimiento, a llegar a veces a una solución mejor de la que tenía en mente, y todo mucho más rápido.',
  },
  project: {
    heading: 'Proyecto destacado',
    title: 'Sistema de pedidos para restauración',
    text: 'Aplicación completa que diseñé y desarrollé yo solo desde cero para un cliente real del sector de la restauración: pedidos en tiempo real, apps móviles para el equipo, panel de gestión y web pública para los clientes.',
    videoTitle: 'Demostración del sistema de pedidos',
    highlightsHeading: 'Qué incluye',
    highlights: [
      'Pedidos en tiempo real mediante WebSocket.',
      'Backend por capas en Java y Spring Boot, con PostgreSQL.',
      'Varias organizaciones en una misma instalación, con los datos aislados.',
      'Autenticación propia con JWT, refresh tokens y revocación de sesiones.',
      'Apps móviles con React Native, backoffice con Angular y web pública con Astro, en español, catalán e inglés.',
      'Despliegue con Docker.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'React Native', 'Angular', 'Astro', 'Docker'],
    privacy:
      'El código es privado porque pertenece al cliente, y el vídeo usa datos de prueba ficticios. Puedo enseñar el código en una entrevista.',
  },
  stories: {
    heading: 'Problemas que he resuelto',
    intro: 'Tres casos de este proyecto, para ver cómo trabajo cuando algo falla.',
    problemLabel: 'El problema',
    solutionLabel: 'La solución',
    items: [
      {
        title: 'Pedidos repetidos en una lista',
        problem:
          'La app móvil avisó de dos elementos con la misma clave en una lista y un pedido salía repetido. Las listas se pedían por número de página, y si entraba o salía un pedido entre dos peticiones, el último de una página reaparecía como primero de la siguiente.',
        solution:
          'Primero lo arreglé en la app quedándome con la primera aparición de cada pedido, pero solo ocultaba el problema: con el mismo desajuste también podía saltarse un pedido. Tres días después cambié la paginación del backend y de la app a cursor, que no depende de qué página sea, y lo comprobé con un test que acepta y rechaza pedidos mientras se recorre la lista.',
      },
      {
        title: 'Correos de confirmación que no se pierden',
        problem:
          'Un pedido confirmado no puede quedarse sin su correo si el servidor de correo falla justo en ese momento.',
        solution:
          'Guardo el correo en una tabla dentro de la misma transacción que el pedido y lo envío después del commit. Si falla, se reintenta con esperas crecientes y un barrido periódico, y reservo cada fila antes de enviarla para evitar que dos procesos manden a la vez el mismo correo.',
      },
      {
        title: 'Datos aislados entre organizaciones',
        problem:
          'Una misma instalación sirve a varias organizaciones, y los datos de una no deben verse desde otra bajo ningún concepto.',
        solution:
          'Cada petición se resuelve en el contexto de su organización, con los orígenes permitidos definidos por organización, y hay tests de aislamiento que comprueban que no se filtran datos entre ellas.',
      },
    ],
  },
  experience: {
    heading: 'Trayectoria',
    jobsHeading: 'Experiencia',
    jobs: [
      {
        role: 'Full Stack Developer',
        company: 'Adetres Software, S.L.',
        period: 'Octubre 2025 – actualidad',
        text: 'Desarrollo y mantenimiento de APIs REST con Java (Spring Boot) y Node.js, aplicaciones móviles con React Native y TypeScript, y funcionalidades en tiempo real. Trabajo en equipo con Git, en una startup donde asumo tareas muy variadas.',
      },
    ],
    educationHeading: 'Formación',
    education: [
      {
        title: 'Desarrollo de Aplicaciones Multiplataforma (ciclo superior)',
        school: 'Institut Nicolau Copèrnic',
        period: '2023 – 2025',
      },
      {
        title: 'Sistemas Microinformáticos y Redes (ciclo medio)',
        school: 'Institut Nicolau Copèrnic',
        period: '2015 – 2019',
      },
    ],
    languagesHeading: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Catalán', level: 'Nativo' },
      { name: 'Inglés', level: 'Fluido' },
    ],
  },
  contact: {
    heading: '¿Hablamos?',
    text: 'Si buscas a alguien con iniciativa, ganas de trabajar y de seguir creciendo en tu equipo, escríbeme.',
    availability:
      'Vivo en <strong>Terrassa (Barcelona)</strong> y estoy dispuesto a trabajar de forma <strong>presencial o híbrida</strong> en <strong>Terrassa, Sant Cugat, Rubí y Barcelona</strong>, y también en <strong>remoto</strong>.',
    emailLabel: 'Escríbeme',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: 'Hecho con Astro y publicado en GitHub Pages.',
};

const en: Content = {
  htmlLang: 'en',
  title: 'Nacho Gallardo · Full Stack Developer',
  description:
    'Full stack developer with initiative and a strong drive to work, learn and grow. Java, Spring Boot, TypeScript and React Native.',
  nav: {
    about: 'About',
    skills: 'Skills',
    project: 'Project',
    stories: 'Problems solved',
    experience: 'Background',
    contact: 'Contact',
  },
  hero: {
    role: 'Full Stack Developer',
    tagline:
      'Full of initiative, with a strong drive to work, learn and grow. I build complete applications, from the backend to the mobile app and the web, and I check that they really work.',
    location: 'Terrassa, Barcelona',
    status: 'Open to new opportunities!',
    contactCta: 'Get in touch',
    projectCta: 'See my project',
    photoAlt: 'Portrait of Nacho Gallardo',
  },
  about: {
    heading: 'About me',
    text: 'I am a full stack developer and I have worked at a startup since October 2025. I really enjoy working and learning: besides my working day, I spend my free time on personal projects that help me keep growing. I enjoy teamwork, good communication and helping others. I am looking for a team where I can contribute and keep improving.',
    traits: [
      {
        title: 'Drive to work',
        text: 'I am truly committed to what I do: I give my best during my working day, I stay the extra time when the team needs me, and I spend my free time on personal projects.',
      },
      {
        title: 'Learning from every mistake',
        text: 'I know I do not know everything, so I learn every day. Mistakes are part of the path: I analyse them, fix them and use them to gain experience.',
      },
      {
        title: 'Teamwork',
        text: 'I enjoy collaborating, communicating clearly and helping my teammates. I believe a good atmosphere and companionship improve everyone’s results.',
      },
      {
        title: 'Initiative',
        text: 'When something is missing or broken, I analyse it and propose a solution without waiting to be asked.',
      },
    ],
  },
  skills: {
    heading: 'Skills',
    groups: {
      backend: 'Backend and data',
      frontend: 'Frontend and mobile',
      tools: 'Tools and practice',
    },
    ai: 'I am in favour of AI: it helps me find solutions adapted to each project, compare different options and, bringing my own judgement and knowledge, sometimes reach a better solution than the one I had in mind, and all of it much faster.',
  },
  project: {
    heading: 'Featured project',
    title: 'Ordering system for restaurants',
    text: 'A complete application that I designed and built on my own, from scratch, for a real restaurant client: real-time orders, mobile apps for the staff, a management panel and a public website for customers.',
    videoTitle: 'Ordering system demo',
    highlightsHeading: 'What it includes',
    highlights: [
      'Real-time orders over WebSocket.',
      'Layered backend in Java and Spring Boot, with PostgreSQL.',
      'Several organisations on one installation, with isolated data.',
      'Custom authentication with JWT, refresh tokens and session revocation.',
      'Mobile apps with React Native, an Angular back office and a public Astro website in Spanish, Catalan and English.',
      'Deployed with Docker.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'React Native', 'Angular', 'Astro', 'Docker'],
    privacy:
      'The source code is private because it belongs to the client, and the video uses fictitious test data. I am happy to walk through the code in an interview.',
  },
  stories: {
    heading: 'Problems I have solved',
    intro: 'Three cases from this project, to show how I work when something breaks.',
    problemLabel: 'The problem',
    solutionLabel: 'The solution',
    items: [
      {
        title: 'Duplicated orders in a list',
        problem:
          'The mobile app warned about two items with the same key in a list, and one order appeared twice. Lists were requested by page number, so if an order came in or left between two requests, the last order of one page reappeared as the first of the next.',
        solution:
          'First I fixed it in the app by keeping the first occurrence of each order, but that only hid the problem: the same mismatch could also make an order be skipped. Three days later I moved the backend and the app to cursor-based pagination, which does not depend on the page number, and verified it with a test that accepts and rejects orders while the list is being traversed.',
      },
      {
        title: 'Confirmation emails that never get lost',
        problem:
          'A confirmed order must not end up without its email if the mail server fails at that exact moment.',
        solution:
          'I store the email in a table inside the same transaction as the order and send it after the commit. If sending fails, it is retried with growing delays and a periodic sweep, and I reserve each row before sending it to prevent two processes from sending the same email at the same time.',
      },
      {
        title: 'Isolated data between organisations',
        problem:
          'One installation serves several organisations, and one organisation must never be able to see another one’s data.',
        solution:
          'Each request is resolved in the context of its organisation, with allowed origins defined per organisation, and isolation tests check that no data leaks between them.',
      },
    ],
  },
  experience: {
    heading: 'Background',
    jobsHeading: 'Experience',
    jobs: [
      {
        role: 'Full Stack Developer',
        company: 'Adetres Software, S.L.',
        period: 'October 2025 – present',
        text: 'Building and maintaining REST APIs with Java (Spring Boot) and Node.js, mobile applications with React Native and TypeScript, and real-time features. Teamwork with Git, in a startup where I take on very varied tasks.',
      },
    ],
    educationHeading: 'Education',
    education: [
      {
        title: 'Multiplatform Application Development (higher vocational degree)',
        school: 'Institut Nicolau Copèrnic',
        period: '2023 – 2025',
      },
      {
        title: 'Microcomputer Systems and Networks (intermediate vocational degree)',
        school: 'Institut Nicolau Copèrnic',
        period: '2015 – 2019',
      },
    ],
    languagesHeading: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'Catalan', level: 'Native' },
      { name: 'English', level: 'Fluent' },
    ],
  },
  contact: {
    heading: 'Let’s talk',
    text: 'If you are looking for someone with initiative, a strong drive to work and a desire to keep growing in your team, write to me.',
    availability:
      'I live in <strong>Terrassa (Barcelona)</strong> and I am willing to work <strong>on-site or hybrid</strong> around <strong>Terrassa, Sant Cugat, Rubí and Barcelona</strong>, and also <strong>remotely</strong>.',
    emailLabel: 'Email me',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: 'Built with Astro and hosted on GitHub Pages.',
};

const ca: Content = {
  htmlLang: 'ca',
  title: 'Nacho Gallardo · Desenvolupador Full Stack',
  description:
    'Desenvolupador full stack amb iniciativa i moltes ganes de treballar, aprendre i créixer. Java, Spring Boot, TypeScript i React Native.',
  nav: {
    about: 'Sobre mi',
    skills: 'Tecnologies',
    project: 'Projecte',
    stories: 'Problemes resolts',
    experience: 'Trajectòria',
    contact: 'Contacte',
  },
  hero: {
    role: 'Desenvolupador Full Stack',
    tagline:
      "Amb molta iniciativa i ganes de treballar, aprendre i créixer. Construeixo aplicacions completes, del backend a l'aplicació mòbil i al web, i comprovo que funcionen de debò.",
    location: 'Terrassa, Barcelona',
    status: 'Obert a noves oportunitats!',
    contactCta: 'Parlem',
    projectCta: 'Veure el meu projecte',
    photoAlt: 'Retrat de Nacho Gallardo',
  },
  about: {
    heading: 'Sobre mi',
    text: "Sóc desenvolupador full stack i treballo en una startup des d'octubre del 2025. M'agrada molt treballar i aprendre: a més de la meva jornada, dedico el meu temps lliure a projectes personals amb els quals continuo creixent. Gaudeixo del treball en equip, de la bona comunicació i d'ajudar els altres. Busco un equip on aportar i seguir millorant.",
    traits: [
      {
        title: 'Ganes de treballar',
        text: "M'implico de debò en el que faig: dono el màxim en la meva jornada, em quedo el temps necessari quan l'equip em necessita i dedico el meu temps lliure als meus projectes personals.",
      },
      {
        title: 'Aprendre de cada error',
        text: 'Sé que no ho sé tot, i per això aprenc cada dia. Els errors són part del camí: els analitzo, els corregeixo i em serveixen per guanyar experiència.',
      },
      {
        title: 'Treball en equip',
        text: "M'agrada col·laborar, comunicar-me amb claredat i ajudar els meus companys. Crec que un bon ambient i el companyerisme milloren el resultat de tothom.",
      },
      {
        title: 'Iniciativa',
        text: "Si alguna cosa falta o no funciona, l'analitzo i proposo una solució sense esperar que m'ho demanin.",
      },
    ],
  },
  skills: {
    heading: 'Tecnologies',
    groups: {
      backend: 'Backend i dades',
      frontend: 'Frontend i mòbil',
      tools: 'Eines i pràctica',
    },
    ai: "Sóc partidari de la IA: m'ajuda a trobar solucions adaptades a cada projecte, a comparar diferents opcions i, aportant el meu criteri i el meu coneixement, a arribar de vegades a una solució millor de la que tenia al cap, i tot molt més ràpid.",
  },
  project: {
    heading: 'Projecte destacat',
    title: 'Sistema de comandes per a restauració',
    text: "Aplicació completa que vaig dissenyar i desenvolupar jo sol des de zero per a un client real del sector de la restauració: comandes en temps real, aplicacions mòbils per a l'equip, un panell de gestió i un web públic per als clients.",
    videoTitle: 'Demostració del sistema de comandes',
    highlightsHeading: 'Què inclou',
    highlights: [
      'Comandes en temps real mitjançant WebSocket.',
      'Backend per capes en Java i Spring Boot, amb PostgreSQL.',
      "Diverses organitzacions en una mateixa instal·lació, amb les dades aïllades.",
      'Autenticació pròpia amb JWT, refresh tokens i revocació de sessions.',
      'Aplicacions mòbils amb React Native, backoffice amb Angular i web públic amb Astro, en castellà, català i anglès.',
      'Desplegament amb Docker.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'WebSocket', 'React Native', 'Angular', 'Astro', 'Docker'],
    privacy:
      'El codi és privat perquè pertany al client, i el vídeo fa servir dades de prova fictícies. Puc ensenyar el codi en una entrevista.',
  },
  stories: {
    heading: 'Problemes que he resolt',
    intro: "Tres casos d'aquest projecte, per veure com treballo quan alguna cosa falla.",
    problemLabel: 'El problema',
    solutionLabel: 'La solució',
    items: [
      {
        title: 'Comandes repetides en una llista',
        problem:
          "L'aplicació mòbil va avisar de dos elements amb la mateixa clau en una llista i una comanda sortia repetida. Les llistes es demanaven per número de pàgina, i si entrava o sortia una comanda entre dues peticions, l'última d'una pàgina reapareixia com a primera de la següent.",
        solution:
          "Primer ho vaig arreglar a l'aplicació quedant-me amb la primera aparició de cada comanda, però només amagava el problema: amb el mateix desajust també es podia saltar una comanda. Tres dies després vaig canviar la paginació del backend i de l'aplicació a cursor, que no depèn de quina pàgina sigui, i ho vaig comprovar amb un test que accepta i rebutja comandes mentre es recorre la llista.",
      },
      {
        title: 'Correus de confirmació que no es perden',
        problem:
          'Una comanda confirmada no pot quedar-se sense el seu correu si el servidor de correu falla just en aquell moment.',
        solution:
          "Deso el correu en una taula dins de la mateixa transacció que la comanda i l'envio després del commit. Si falla, es reintenta amb esperes creixents i un escombrat periòdic, i reservo cada fila abans d'enviar-la per evitar que dos processos enviïn alhora el mateix correu.",
      },
      {
        title: 'Dades aïllades entre organitzacions',
        problem:
          "Una mateixa instal·lació serveix diverses organitzacions, i les dades d'una no s'han de veure des d'una altra sota cap concepte.",
        solution:
          "Cada petició es resol en el context de la seva organització, amb els orígens permesos definits per organització, i hi ha tests d'aïllament que comproven que no es filtren dades entre elles.",
      },
    ],
  },
  experience: {
    heading: 'Trajectòria',
    jobsHeading: 'Experiència',
    jobs: [
      {
        role: 'Full Stack Developer',
        company: 'Adetres Software, S.L.',
        period: 'Octubre 2025 – actualitat',
        text: "Desenvolupament i manteniment d'APIs REST amb Java (Spring Boot) i Node.js, aplicacions mòbils amb React Native i TypeScript, i funcionalitats en temps real. Treball en equip amb Git, en una startup on assumeixo tasques molt variades.",
      },
    ],
    educationHeading: 'Formació',
    education: [
      {
        title: "Desenvolupament d'Aplicacions Multiplataforma (cicle superior)",
        school: 'Institut Nicolau Copèrnic',
        period: '2023 – 2025',
      },
      {
        title: 'Sistemes Microinformàtics i Xarxes (cicle mitjà)',
        school: 'Institut Nicolau Copèrnic',
        period: '2015 – 2019',
      },
    ],
    languagesHeading: 'Idiomes',
    languages: [
      { name: 'Castellà', level: 'Natiu' },
      { name: 'Català', level: 'Natiu' },
      { name: 'Anglès', level: 'Fluid' },
    ],
  },
  contact: {
    heading: 'Parlem?',
    text: 'Si busques algú amb iniciativa, ganes de treballar i de seguir creixent al teu equip, escriu-me.',
    availability:
      'Visc a <strong>Terrassa (Barcelona)</strong> i estic disposat a treballar de forma <strong>presencial o híbrida</strong> a <strong>Terrassa, Sant Cugat, Rubí i Barcelona</strong>, i també en <strong>remot</strong>.',
    emailLabel: 'Escriu-me',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  footer: 'Fet amb Astro i publicat a GitHub Pages.',
};

export const content: Record<Lang, Content> = { es, en, ca };
