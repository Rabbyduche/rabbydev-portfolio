# Portfolio — guide de démarrage

Ce site est un petit site vitrine statique : il fonctionne sans installation ni abonnement spécial. Tu peux modifier les fichiers dans Visual Studio Code, puis publier le dossier avec GitHub et Netlify.

## 1. Ouvrir le site dans Visual Studio Code

1. Télécharge et installe **Visual Studio Code** si ce n’est pas déjà fait : <https://code.visualstudio.com/>.
2. Dans VS Code, choisis **Fichier > Ouvrir un dossier…** et sélectionne le dossier `portfolio`.
3. Ouvre `index.html`, `style.css` et `script.js` depuis la colonne de gauche.
4. Pour voir le site, ouvre `index.html` dans ton navigateur. Tu peux aussi installer l’extension **Live Server** dans VS Code, puis cliquer sur **Go Live**.

## 2. Personnaliser RabbyDev

Le nom RabbyDev et les principales prestations sont déjà intégrés. Tu peux encore ajouter ton prénom, ta ville, tes coordonnées et préciser les types de clients que tu souhaites accompagner dans `index.html`.

Dans la section Contact de `index.html`, remplace `votre.email@exemple.com` par ton email, `+33 0 00 00 00 00` par ton numéro et `33000000000` dans le lien WhatsApp par ton numéro au format international sans espaces. Le bouton « Contacter RabbyDev » affiche ces coordonnées quand on clique dessus. Remplace aussi le lien LinkedIn par ton profil. Les deux projets affichés sont des exemples de mise en page : remplace leurs titres, descriptions et visuels par tes vraies réalisations, ou retire ces cartes si tu débutes.

La palette bleu nuit et bleue est appliquée à partir de tes références `#021024`, `#052659`, `#5483B3`, `#7DA0CA` et `#C1E8FF`. Pour la modifier, ouvre `style.css` et ajuste les couleurs en haut du fichier ainsi que celles des illustrations de projets.

## 3. Publier avec GitHub et Netlify

1. Sur GitHub, crée un nouveau dépôt **public** nommé par exemple `mon-portfolio`. Ne coche pas l’option pour ajouter un README (le projet en a déjà un).
2. Dans Netlify, connecte-toi puis choisis **Add new site > Import an existing project**.
3. Connecte GitHub, sélectionne le dépôt `mon-portfolio`, puis choisis **Deploy**. Il n’y a aucune commande de compilation à renseigner : laisse les champs de commande et de dossier de publication vides.
4. Netlify publiera le site et te donnera une adresse en `netlify.app`. Tu pourras choisir un nom de site dans les réglages Netlify.

Pour envoyer les fichiers du dossier sur GitHub sans ligne de commande, utilise l’application **GitHub Desktop** : ajoute le dossier local comme dépôt, fais un commit, puis **Publish repository**. Ensuite, chaque fois que tu modifies le site, fais un commit et clique sur **Push origin** ; Netlify republiera automatiquement le site.

## À savoir

- Le bouton email ouvre l’application de messagerie du visiteur ; ce modèle ne collecte pas les messages dans une base de données.
- Les polices sont chargées depuis Google Fonts. Si le visiteur est hors ligne, des polices de remplacement sont utilisées.
- Le nom, le texte, les exemples de projet et l’adresse email sont des éléments temporaires à remplacer avant publication.
