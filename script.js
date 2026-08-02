const translations = {
  fr: {
    navProfile: 'Profil',
    navSkills: 'Compétences',
    navProjects: 'Projets',
    navContact: 'Contact',
    heroTitle: 'Bienvenue sur mon portfolio',
    heroSubtitle: 'Je suis Lacina Levi Ouattara, étudiant en BTS Informatique, passionné par le développement web, l’Intelligence Artificielle et la cybersécurité.',
    heroPrimary: 'Voir mes projets',
    heroSecondary: 'Télécharger mon CV',
    profileTitle: 'Profil',
    profileText1: 'Etudiant en BTS Informatique, option Développement d’Applications (IDA), après une première année validée.',
    profileText2: 'Passionné par le développement web, l’automatisation et les projets à impact. J’aime créer des outils utiles et comprendre comment les choses fonctionnent en profondeur.',
    profileText3: 'Je cherche des stages, des collaborations sur des projets concrets et des opportunités pour progresser sur le déploiement et l’architecture.',
    skillsTitle: 'Compétences',
    skillsLangTitle: 'Langages',
    skillHtmlCss: 'HTML, CSS',
    skillJs: 'JavaScript',
    skillPython: 'Python',
    skillDart: 'Dart',
    skillsFrameworkTitle: 'Frameworks / Bibliothèques',
    skillFrameworks: 'À compléter (React, Vue, Flask, etc.)',
    skillsToolsTitle: 'Outils',
    skillGit: 'Git, GitHub',
    skillVscode: 'VS Code',
    skillFigma: 'Figma (bases)',
    skillsConceptsTitle: 'Concepts',
    skillDb: 'Bases de données relationnelles',
    skillApi: 'API REST (notions)',
    skillMvc: 'Architecture MVC (notions)',
    projectsTitle: 'Projets',
    projectsIntro: 'Quelques projets sur lesquels j’ai travaillé, avec des liens vers le code.',
    project1Title: 'Générateur de mot de passe',
    project1Desc: 'Petit projet utile pour générer des mots de passe sécurisés et apprendre les bases de la programmation.',
    project1Tech: 'Tech : Python',
    project2Title: 'Application de gestion de tâches',
    project2Desc: 'Gestionnaire de tâches en ligne de commande développé avec Dart pour organiser ses priorités.',
    project2Tech: 'Tech : Dart',
    project3Title: 'Application de gestion',
    project3Desc: 'Projet à venir, pensé pour renforcer la logique de gestion et l’expérience utilisateur.',
    project3Tech: 'Tech : Dart',
    projectLinkCode: 'Voir le code',
    projectLinkDemo: 'Démo bientôt',
    contactTitle: 'Contact',
    contactIntro: 'Tu as un projet, une opportunité de stage ou simplement une question ? N’hésite pas à m’écrire.',
    contactEmailLabel: 'Email :',
    contactGitHubLabel: 'GitHub :',
    contactGithubText: 'Collaborer sur GitHub',
    contactLinkedInLabel: 'LinkedIn :',
    contactLinkedInText: 'Voir le profil',
    contactWhatsAppLabel: 'WhatsApp :',
    contactWhatsAppText: 'Envoyer un message',
    footerText: '© 2026 Lacina Levi Ouattara – Portfolio étudiant BTS IDA',
    themeToggleLabel: 'Mode sombre',
    themeToggleLight: 'Mode clair',
    themeToggleDark: 'Mode sombre'
  },
  en: {
    navProfile: 'Profile',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navContact: 'Contact',
    heroTitle: 'Welcome to my portfolio',
    heroSubtitle: 'I am Lacina Levi Ouattara, a student in Computer Science, passionate about web development, Artificial Intelligence and cybersecurity.',
    heroPrimary: 'See my projects',
    heroSecondary: 'Download my CV',
    profileTitle: 'Profile',
    profileText1: 'Student in Computer Science, specializing in Application Development (IDA), after successfully completing the first year.',
    profileText2: 'Passionate about web development, automation and impactful projects. I enjoy building useful tools and understanding how things work in depth.',
    profileText3: 'I am looking for internships, collaborations on concrete projects and opportunities to grow in deployment and architecture.',
    skillsTitle: 'Skills',
    skillsLangTitle: 'Languages',
    skillHtmlCss: 'HTML, CSS',
    skillJs: 'JavaScript',
    skillPython: 'Python',
    skillDart: 'Dart',
    skillsFrameworkTitle: 'Frameworks / Libraries',
    skillFrameworks: 'To be completed (React, Vue, Flask, etc.)',
    skillsToolsTitle: 'Tools',
    skillGit: 'Git, GitHub',
    skillVscode: 'VS Code',
    skillFigma: 'Figma (basics)',
    skillsConceptsTitle: 'Concepts',
    skillDb: 'Relational databases',
    skillApi: 'REST APIs (basics)',
    skillMvc: 'MVC architecture (basics)',
    projectsTitle: 'Projects',
    projectsIntro: 'A few projects I have worked on, with links to the code.',
    project1Title: 'Password generator',
    project1Desc: 'A helpful project to generate secure passwords and learn the basics of programming.',
    project1Tech: 'Tech: Python',
    project2Title: 'Task management app',
    project2Desc: 'A command-line task manager built with Dart to organize priorities.',
    project2Tech: 'Tech: Dart',
    project3Title: 'Management app',
    project3Desc: 'Upcoming project designed to strengthen business logic and user experience.',
    project3Tech: 'Tech: Dart',
    projectLinkCode: 'View code',
    projectLinkDemo: 'Demo soon',
    contactTitle: 'Contact',
    contactIntro: 'You have a project, an internship opportunity or just a question? Feel free to write to me.',
    contactEmailLabel: 'Email:',
    contactGitHubLabel: 'GitHub:',
    contactGithubText: 'Collaborate on GitHub',
    contactLinkedInLabel: 'LinkedIn:',
    contactLinkedInText: 'View profile',
    contactWhatsAppLabel: 'WhatsApp:',
    contactWhatsAppText: 'Send a message',
    footerText: '© 2026 Lacina Levi Ouattara – Student portfolio BTS IDA',
    themeToggleLabel: 'Dark mode',
    themeToggleLight: 'Light mode',
    themeToggleDark: 'Dark mode'
  }
};

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

let currentLang = localStorage.getItem('portfolio-lang') || 'fr';
let currentTheme = localStorage.getItem('portfolio-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
  currentTheme = theme;
  localStorage.setItem('portfolio-theme', theme);

  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeText = themeToggle?.querySelector('.theme-text');

  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  if (themeText) {
    themeText.textContent = theme === 'dark'
      ? translations[currentLang].themeToggleLight
      : translations[currentLang].themeToggleDark;
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('portfolio-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    const value = translations[lang][key];
    if (value) {
      element.textContent = value;
    }
  });

  if (langToggle) {
    langToggle.querySelector('.lang-text').textContent = lang.toUpperCase();
  }

  const title = document.querySelector('title');
  if (title) {
    title.textContent = lang === 'fr'
      ? 'Lacina Levi Ouattara – Portfolio BTS IDA'
      : 'Lacina Levi Ouattara – BTS IDA Portfolio';
  }

  if (themeToggle?.querySelector('.theme-text')) {
    themeToggle.querySelector('.theme-text').textContent = currentTheme === 'dark'
      ? translations[lang].themeToggleLight
      : translations[lang].themeToggleDark;
  }
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

function highlightActiveLink() {
  const scrollY = window.scrollY;
  let currentSectionId = '';

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      currentSectionId = sectionId;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const nextLang = currentLang === 'fr' ? 'en' : 'fr';
    applyLanguage(nextLang);
  });
}

window.addEventListener('scroll', highlightActiveLink);
window.addEventListener('load', () => {
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  highlightActiveLink();
});

document.querySelectorAll('#contact a').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('#contact a').forEach(item => item.classList.remove('clicked'));
    this.classList.add('clicked');
  });
});