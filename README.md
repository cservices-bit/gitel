# GITEL

GITEL est un environnement de travail destiné aux développeurs et aux professionnels de l’informatique.

## Démarrer

- Node.js 20 ou supérieur recommandé
- `npm install`
- `npm run dev`
- `npm run build` pour produire la version de production

## Fonctions réellement disponibles dans cette version

- Tableau de bord et navigation entre les modules.
- Création de projets avec persistance locale dans le navigateur.
- Recherche de modules avec `Ctrl+K` ou `⌘K`.
- Éditeur de texte local dont le contenu est conservé dans le navigateur.
- Interface responsive.

## Fonctions non encore connectées

Les modules GITEL AI, GITEL Data, GITEL Cloud, GitHub, l’authentification, le terminal et l’exécution sécurisée de code ne sont pas encore des services opérationnels. Aucun faux résultat n’est affiché pour ces intégrations.

## Architecture actuelle

- React 18
- Vite 6
- lucide-react
- CSS responsive

Cette version est une fondation frontend. Elle ne doit pas être considérée comme une plateforme de production avant l’ajout et la validation de son backend, de l’authentification et des services réels.
