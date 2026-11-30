// Datos que no dependen del idioma.
export const site = {
  name: 'Nacho Gallardo',
  github: 'https://github.com/ngallardo4',
  linkedin: 'https://www.linkedin.com/in/nachogallardomorales/',
  // El correo se monta en el navegador (ver Portfolio.astro) para que no
  // aparezca completo en el HTML y los bots de spam lo tengan más difícil.
  emailUser: 'ngallardomorales',
  emailDomain: 'gmail.com',
  videoId: 'QSLHgTmr1Wc',
} as const;

export const skills = [
  {
    key: 'backend',
    items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs', 'WebSocket', 'PostgreSQL', 'MySQL'],
  },
  {
    key: 'frontend',
    items: ['TypeScript', 'React', 'React Native', 'Angular', 'Astro', 'Kotlin'],
  },
  {
    key: 'tools',
    items: ['Docker', 'Git', 'Testing', 'Code review'],
  },
] as const;
