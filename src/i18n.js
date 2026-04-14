// i18n.js — Portfolio multilingual switcher (FR / ES / EN)

const TRANSLATIONS = {
    fr: {
        nav: {
            about: "À propos",
            projects: "Projets",
            parcours: "Parcours",
            contact: "Contact"
        },
        hero: {
            badge: "Disponible pour de nouveaux projets",
            subtitle: "Développeur Full Stack passionné, je conçois des applications web modernes et des solutions sur-mesure avec rigueur et créativité.",
            card: { location: "Granada, Espagne" },
            cta: {
                projects: "Voir mes projets",
                contact: "Me contacter"
            },
            stats: {
                years: "Ans de dev",
                projects: "Projets",
                languages: "Langues"
            }
        },
        about: {
            label: "À propos",
            title: "Qui suis-je ?",
            desc: "Passionné, créatif et engagé — un développeur avec un parcours humain riche.",
            p1: "Passionné et toujours impliqué avec exigence dans les projets que j'entreprends, je m'appuie sur une expérience technique solide et un goût prononcé pour la résolution de problèmes.",
            p2: "Créatif, curieux et épanoui dans un contexte coopératif, je cherche constamment à apprendre et à m'améliorer. Mon parcours atypique — de l'animation socio-culturelle au développement web — m'a doté d'une forte capacité d'adaptation, de gestion de projet et d'un sens aigu du travail en équipe.",
            p3: "Actuellement en Master Programmation et Développement d'Applications, je continue de me former tout en développant des projets freelance.",
            lang: {
                fr_name: "Français",
                es_name: "Espagnol",
                en_name: "Anglais",
                native: "Natif",
                advanced: "Avancé",
                intermediate: "Intermédiaire+"
            }
        },
        skills: {
            languages: "Langages",
            web: "Web",
            frameworks: "Frameworks",
            cms: "CMS",
            devops: "DevOps",
            methods: "Méthodes",
            ai: "IA & Outils"
        },
        projects: {
            label: "Projets",
            title: "Mes réalisations",
            desc: "Une sélection de projets représentatifs de mon savoir-faire.",
            filter: {
                all: "Tous",
                wordpress: "WordPress",
                django: "Django / Python",
                client: "Projets clients",
                training: "Formation"
            },
            visit_link: "Voir le site",
            source_link: "Code source",
            majie: {
                desc: "Site WordPress personnalisé pour une association d'aide aux mineurs étrangers isolés. Thème custom, design sur-mesure et déploiement complet."
            },
            archeo: {
                title: "Application Archéologie",
                desc: "Application web Django pour l'archivage et la valorisation de ressources de fouilles archéologiques. API REST et interface utilisateur."
            },
            agence: {
                title: "Projets Agence 36Pixels",
                desc: "Création et maintenance de sites WordPress pour des clients comme Freelance.com, Nutrilien et Viltier. Thèmes custom, WooCommerce, CI/CD."
            },
            litrevu: {
                desc: "Réseau social dédié aux recommandations de livres, développé en formation. Critiques, demandes de critiques et abonnements."
            }
        },
        parcours: {
            label: "Parcours",
            title: "Expérience & Formation",
            desc: "Un parcours riche, de l'animation socio-culturelle au développement web.",
            tab: {
                experience: "💼 Expérience",
                education: "🎓 Formation",
                volunteering: "🤝 Bénévolat"
            },
            exp1: {
                title: "Développeur Freelance",
                company: "Indépendant",
                items: "<ul><li>Gestion relation client et livraison de solutions web sur-mesure</li><li>Site WordPress custom pour l'association Majie</li><li>Application Django pour l'archéologie</li><li>Portfolio Angular 19 : développement et déploiement</li></ul>"
            },
            exp2: {
                title: "Développeur Web",
                company: "Agence Web 36Pixels — Noisy-le-Grand (télétravail)",
                items: "<ul><li>Gestion WordPress : installation, maintenance et déploiement de multiples sites</li><li>Développement custom : thèmes personnalisés, templates PHP, hooks et JS/SCSS</li><li>Administration BDD avec SQL et PhpMyAdmin</li><li>GitLab pour le versioning et les pipelines CI/CD</li></ul>"
            },
            exp3: {
                title: "Chef de projet",
                company: "Centre socio-culturel Tempo — Blain",
                items: "<ul><li>Gestion de projet sur la fracture numérique</li><li>Création d'un mini-FabLab : imprimantes 3D, découpeuses numériques</li><li>Ateliers numériques intergénérationnels</li><li>Programme de reconditionnement informatique sous Linux</li></ul>"
            },
            exp4: {
                title: "Animateur socio-culturel",
                company: "Diverses structures — Bordeaux",
                items: "<ul><li>Conception de projets pédagogiques</li><li>Gestion et formation d'équipes</li><li>Animation d'activités éducatives</li></ul>"
            },
            edu1: { title: "Master Programmation et Développement d'Applications", desc: "Formation axée sur le développement fullstack moderne : Angular, Spring Boot, TDD en Java, méthodologie Agile et intégration des agents IA dans le workflow de développement." },
            edu2: {
                title: "Développement d'Applications",
                desc: "Développement d'Applications Web (niveau EQF 6)"
            },
            edu3: { desc: "Développement de projets & Management (niveau EQF 5)" },
            vol1: {
                title: "Animation d'ateliers numériques",
                company: "Casal Marianao — Sant Boi de Llobregat, Espagne",
                desc: "Conception et animation de cours d'informatique pour seniors : droits d'accès au numérique, accompagnement smartphone, développement de la littératie numérique."
            },
            vol2: {
                title: "Formation d'animateurs",
                desc: "Animation de formations dans le cadre des cursus BAFA, BAFD, BPJEPS et DEJEPS."
            },
            vol3: {
                title: "Accompagnement de jeunes en solidarité internationale",
                items: "<ul><li>Participation au Conseil d'Administration</li><li>Préparation de groupes de jeunes de 16 à 25 ans au départ</li><li>Accompagnement de projets de solidarité internationale</li><li>Projet d'échange interculturel au Sénégal</li></ul>"
            }
        },
        contact: {
            label: "Contact",
            title: "Ouvert aux opportunités",
            desc: "En recherche d'un poste en développement web.",
            text: "Je suis actuellement à la recherche d'un CDI ou d'une alternance en développement web fullstack. N'hésitez pas à me contacter pour échanger sur vos besoins !",
            phone: "Téléphone",
            location: {
                label: "Localisation",
                value: "Granada, Espagne"
            },
            cta: {
                title: "Vous recrutez ? 👋",
                desc: "Développeur fullstack basé à Grenade, disponible rapidement. Envoyez-moi un email et je vous répondrai dans les plus brefs délais.",
                email: "Envoyer un email",
                cv: "Télécharger mon CV"
            }
        },
        footer: {
            text: "© 2026 Guillaume Even — Construit avec <span class=\"heart\">❤</span> en vanilla HTML, CSS &amp; JS"
        },
        cv: { href: "src/files/cv_fr.pdf" }
    },

    en: {
        nav: {
            about: "About",
            projects: "Projects",
            parcours: "Journey",
            contact: "Contact"
        },
        hero: {
            badge: "Available for new projects",
            subtitle: "Passionate Full Stack Developer, I design modern web applications and custom solutions with rigor and creativity.",
            card: { location: "Granada, Spain" },
            cta: {
                projects: "See my projects",
                contact: "Contact me"
            },
            stats: {
                years: "Years dev",
                projects: "Projects",
                languages: "Languages"
            }
        },
        about: {
            label: "About",
            title: "Who am I?",
            desc: "Passionate, creative and committed — a developer with a rich human journey.",
            p1: "Committed and demanding in every project I take on, I rely on solid technical experience and a strong taste for problem-solving.",
            p2: "Creative, curious and thriving in collaborative settings, I constantly seek to learn and improve. My atypical background — from community outreach to web development — has given me strong adaptability, project management skills and sharp teamwork instincts.",
            p3: "Currently pursuing a Master's in Software Development, I continue learning while developing freelance projects.",
            lang: {
                fr_name: "French",
                es_name: "Spanish",
                en_name: "English",
                native: "Native",
                advanced: "Advanced",
                intermediate: "Intermediate+"
            }
        },
        skills: {
            languages: "Languages",
            web: "Web",
            frameworks: "Frameworks",
            cms: "CMS",
            devops: "DevOps",
            methods: "Methods",
            ai: "AI & Tools"
        },
        projects: {
            label: "Projects",
            title: "My work",
            desc: "A selection of projects representative of my expertise.",
            filter: {
                all: "All",
                wordpress: "WordPress",
                django: "Django / Python",
                client: "Client projects",
                training: "Training"
            },
            visit_link: "Visit site",
            source_link: "Source code",
            majie: {
                desc: "Custom WordPress site for an NGO supporting unaccompanied foreign minors. Custom theme, tailored design and full deployment."
            },
            archeo: {
                title: "Archaeology App",
                desc: "Django web application for archiving and showcasing archaeological excavation resources. REST API and user interface."
            },
            agence: {
                title: "Agency Projects — 36Pixels",
                desc: "Creation and maintenance of WordPress sites for clients such as Freelance.com, Nutrilien and Viltier. Custom themes, WooCommerce, CI/CD."
            },
            litrevu: {
                desc: "Social network dedicated to book recommendations, developed during a training program. Reviews, review requests and subscriptions."
            }
        },
        parcours: {
            label: "Journey",
            title: "Experience & Education",
            desc: "A rich journey, from community work to web development.",
            tab: {
                experience: "💼 Experience",
                education: "🎓 Education",
                volunteering: "🤝 Volunteering"
            },
            exp1: {
                title: "Freelance Developer",
                company: "Self-employed",
                items: "<ul><li>Client management and delivery of custom web solutions</li><li>Custom WordPress site for the Majie association</li><li>Django application for archaeology</li><li>Angular 19 portfolio: development and deployment</li></ul>"
            },
            exp2: {
                title: "Web Developer",
                company: "Web Agency 36Pixels — Noisy-le-Grand (remote)",
                items: "<ul><li>WordPress management: installation, maintenance and deployment of multiple sites</li><li>Custom development: custom themes, PHP templates, hooks and JS/SCSS</li><li>Database administration with SQL and PhpMyAdmin</li><li>GitLab for versioning and CI/CD pipelines</li></ul>"
            },
            exp3: {
                title: "Project Manager",
                company: "Socio-cultural Centre Tempo — Blain",
                items: "<ul><li>Project management on the digital divide</li><li>Creation of a mini-FabLab: 3D printers, digital cutters</li><li>Intergenerational digital workshops</li><li>Computer reconditioning program under Linux</li></ul>"
            },
            exp4: {
                title: "Community Worker",
                company: "Various organizations — Bordeaux",
                items: "<ul><li>Design of educational projects</li><li>Team management and training</li><li>Educational activity coordination</li></ul>"
            },
            edu1: { title: "Master's in Software Development", desc: "Modern fullstack curriculum focused on Angular, Spring Boot, Java TDD, Agile methodology and integration of AI agents in the development workflow." },
            edu2: {
                title: "Application Development",
                desc: "Web Application Development (EQF level 6)"
            },
            edu3: { desc: "Project Development & Management (EQF level 5)" },
            vol1: {
                title: "Digital Workshop Facilitation",
                company: "Casal Marianao — Sant Boi de Llobregat, Spain",
                desc: "Design and delivery of computer courses for seniors: digital access rights, smartphone support, digital literacy development."
            },
            vol2: {
                title: "Trainer Training",
                desc: "Leading training sessions within the BAFA, BAFD, BPJEPS and DEJEPS curriculum."
            },
            vol3: {
                title: "Youth Support in International Solidarity",
                items: "<ul><li>Participation in the Board of Directors</li><li>Preparation of groups of young people aged 16–25 for departure</li><li>Support for international solidarity projects</li><li>Intercultural exchange project in Senegal</li></ul>"
            }
        },
        contact: {
            label: "Contact",
            title: "Open to opportunities",
            desc: "Looking for a web development position.",
            text: "I'm currently looking for a permanent or apprenticeship position in fullstack web development. Feel free to get in touch to discuss your needs!",
            phone: "Phone",
            location: {
                label: "Location",
                value: "Granada, Spain"
            },
            cta: {
                title: "Hiring? 👋",
                desc: "Fullstack developer based in Granada, available soon. Send me an email and I'll get back to you quickly.",
                email: "Send an email",
                cv: "Download my CV"
            }
        },
        footer: {
            text: "© 2026 Guillaume Even — Built with <span class=\"heart\">❤</span> in vanilla HTML, CSS &amp; JS"
        },
        cv: { href: "src/files/cv.pdf" }
    },

    es: {
        nav: {
            about: "Sobre mí",
            projects: "Proyectos",
            parcours: "Trayectoria",
            contact: "Contacto"
        },
        hero: {
            badge: "Disponible para nuevos proyectos",
            subtitle: "Desarrollador Full Stack apasionado, diseño aplicaciones web modernas y soluciones a medida con rigor y creatividad.",
            card: { location: "Granada, España" },
            cta: {
                projects: "Ver mis proyectos",
                contact: "Contactarme"
            },
            stats: {
                years: "Años dev",
                projects: "Proyectos",
                languages: "Idiomas"
            }
        },
        about: {
            label: "Sobre mí",
            title: "¿Quién soy?",
            desc: "Apasionado, creativo y comprometido — un desarrollador con un rico recorrido humano.",
            p1: "Apasionado y siempre implicado con exigencia en los proyectos que emprendo, me apoyo en una sólida experiencia técnica y un marcado gusto por la resolución de problemas.",
            p2: "Creativo, curioso y en mi elemento en un contexto cooperativo, busco constantemente aprender y mejorar. Mi trayectoria atípica — de la animación sociocultural al desarrollo web — me ha dotado de una gran capacidad de adaptación, gestión de proyectos y un agudo sentido del trabajo en equipo.",
            p3: "Actualmente cursando un Máster en Programación y Desarrollo de Aplicaciones, sigo formándome mientras desarrollo proyectos freelance.",
            lang: {
                fr_name: "Francés",
                es_name: "Español",
                en_name: "Inglés",
                native: "Nativo",
                advanced: "Avanzado",
                intermediate: "Intermedio+"
            }
        },
        skills: {
            languages: "Lenguajes",
            web: "Web",
            frameworks: "Frameworks",
            cms: "CMS",
            devops: "DevOps",
            methods: "Métodos",
            ai: "IA & Herramientas"
        },
        projects: {
            label: "Proyectos",
            title: "Mis proyectos",
            desc: "Una selección de proyectos representativos de mi conocimiento.",
            filter: {
                all: "Todos",
                wordpress: "WordPress",
                django: "Django / Python",
                client: "Proyectos cliente",
                training: "Formación"
            },
            visit_link: "Ver el sitio",
            source_link: "Código fuente",
            majie: {
                desc: "Sitio WordPress personalizado para una asociación de ayuda a menores extranjeros no acompañados. Tema custom, diseño a medida y despliegue completo."
            },
            archeo: {
                title: "Aplicación Arqueología",
                desc: "Aplicación web Django para el archivado y valorización de recursos de excavaciones arqueológicas. API REST e interfaz de usuario."
            },
            agence: {
                title: "Proyectos Agencia 36Pixels",
                desc: "Creación y mantenimiento de sitios WordPress para clientes como Freelance.com, Nutrilien y Viltier. Temas custom, WooCommerce, CI/CD."
            },
            litrevu: {
                desc: "Red social dedicada a las recomendaciones de libros, desarrollada en formación. Críticas, solicitudes de crítica y suscripciones."
            }
        },
        parcours: {
            label: "Trayectoria",
            title: "Experiencia & Formación",
            desc: "Un recorrido rico, de la animación sociocultural al desarrollo web.",
            tab: {
                experience: "💼 Experiencia",
                education: "🎓 Formación",
                volunteering: "🤝 Voluntariado"
            },
            exp1: {
                title: "Desarrollador Freelance",
                company: "Independiente",
                items: "<ul><li>Gestión de relaciones con clientes y entrega de soluciones web a medida</li><li>Sitio WordPress custom para la asociación Majie</li><li>Aplicación Django para arqueología</li><li>Portfolio Angular 19: desarrollo y despliegue</li></ul>"
            },
            exp2: {
                title: "Desarrollador Web",
                company: "Agencia Web 36Pixels — Noisy-le-Grand (teletrabajo)",
                items: "<ul><li>Gestión WordPress: instalación, mantenimiento y despliegue de múltiples sitios</li><li>Desarrollo custom: temas personalizados, plantillas PHP, hooks y JS/SCSS</li><li>Administración de BDD con SQL y PhpMyAdmin</li><li>GitLab para el versionado y pipelines CI/CD</li></ul>"
            },
            exp3: {
                title: "Responsable de proyectos",
                company: "Centro sociocultural Tempo — Blain",
                items: "<ul><li>Gestión de proyectos sobre la brecha digital</li><li>Creación de un mini-FabLab: impresoras 3D, cortadoras numéricas</li><li>Talleres digitales intergeneracionales</li><li>Programa de reacondicionamiento informático bajo Linux</li></ul>"
            },
            exp4: {
                title: "Animador sociocultural",
                company: "Diversas estructuras — Bordeaux",
                items: "<ul><li>Concepción de proyectos pedagógicos</li><li>Gestión y formación de equipos</li><li>Animación de actividades educativas</li></ul>"
            },
            edu1: { title: "Máster en Programación y Desarrollo de Aplicaciones", desc: "Formación centrada en el desarrollo fullstack moderno: Angular, Spring Boot, TDD en Java, metodología Ágil e integración de agentes IA en el flujo de desarrollo." },
            edu2: {
                title: "Desarrollo de Aplicaciones",
                desc: "Desarrollo de Aplicaciones Web (nivel EQF 6)"
            },
            edu3: { desc: "Desarrollo de proyectos y Management (nivel EQF 5)" },
            vol1: {
                title: "Animación de talleres digitales",
                company: "Casal Marianao — Sant Boi de Llobregat, España",
                desc: "Concepción y animación de cursos informáticos para personas mayores: derechos de acceso digital, acompañamiento con smartphone, desarrollo de la alfabetización digital."
            },
            vol2: {
                title: "Formación de animadores",
                desc: "Animación de formaciones en el marco de los cursos BAFA, BAFD, BPJEPS y DEJEPS."
            },
            vol3: {
                title: "Acompañamiento de jóvenes en solidaridad internacional",
                items: "<ul><li>Participación en el Consejo de Administración</li><li>Preparación de grupos de jóvenes de 16 a 25 años para la partida</li><li>Acompañamiento de proyectos de solidaridad internacional</li><li>Proyecto de intercambio intercultural en Senegal</li></ul>"
            }
        },
        contact: {
            label: "Contacto",
            title: "Abierto a oportunidades",
            desc: "En busca de un puesto en desarrollo web.",
            text: "Actualmente busco un puesto fijo o en alternancia en desarrollo web fullstack. ¡No dude en contactarme para hablar de sus necesidades!",
            phone: "Teléfono",
            location: {
                label: "Ubicación",
                value: "Granada, España"
            },
            cta: {
                title: "¿Contratas? 👋",
                desc: "Desarrollador fullstack con base en Granada, disponible rápidamente. Envíame un correo y te responderé cuanto antes.",
                email: "Enviar un email",
                cv: "Descargar mi CV"
            }
        },
        footer: {
            text: "© 2026 Guillaume Even — Construido con <span class=\"heart\">❤</span> en vanilla HTML, CSS &amp; JS"
        },
        cv: { href: "src/files/cv_es.pdf" }
    }
};

// Resolve a dotted key path within an object (e.g. "hero.cta.projects")
function _resolve(obj, key) {
    return key.split(".").reduce((o, k) => o?.[k], obj);
}

function applyTranslations(lang) {
    const t = TRANSLATIONS[lang];
    if (!t) return;

    // Update HTML lang attribute for accessibility and SEO
    document.documentElement.lang = lang;

    // Plain text replacements
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const text = _resolve(t, el.dataset.i18n);
        if (text !== undefined) el.textContent = text;
    });

    // innerHTML replacements (lists, content with embedded HTML)
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const html = _resolve(t, el.dataset.i18nHtml);
        if (html !== undefined) el.innerHTML = html;
    });

    // CV download link href
    document.querySelectorAll("[data-cv-href]").forEach(el => {
        const href = _resolve(t, "cv.href");
        if (href) el.href = href;
    });

    // Update active language button state
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("lang") || "fr";
    applyTranslations(saved);

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => applyTranslations(btn.dataset.lang));
    });
});
