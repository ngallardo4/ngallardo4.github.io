# Portfolio de Nacho Gallardo

Web personal en español e inglés, hecha con [Astro](https://astro.build) y publicada en GitHub Pages:
<https://ngallardo4.github.io>

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera el sitio estático en dist/
npm run preview  # sirve dist/ en local
```

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Textos (español e inglés) | `src/i18n/content.ts` |
| Tecnologías, correo, GitHub y vídeo | `src/data/site.ts` |
| Estructura de la página | `src/components/Portfolio.astro` |
| Estilos | `src/styles/global.css` |

## Publicación

Cada `git push` a `main` compila y publica la web con GitHub Actions
(`.github/workflows/deploy.yml`). En el repositorio, en *Settings → Pages*, el origen
(*Source*) tiene que estar en **GitHub Actions**.
