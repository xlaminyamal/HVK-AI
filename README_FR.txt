HVK AI — VERSION WEB INSTALLABLE (PWA)

Cette version reprend le projet fourni et ajoute les fichiers nécessaires à une application web installable :
- manifest.webmanifest
- service-worker.js (mise en cache de l'interface)
- icônes PWA 192x192 et 512x512
- métadonnées d'installation iPhone

L'interface, le serveur Express et la connexion API OpenAI existants sont conservés.

LANCEMENT LOCAL SUR MAC
1. Décompresse le ZIP.
2. Ouvre Terminal dans le dossier HVK_AI_projet.
3. Lance : npm install
4. Copie .env.example vers .env et ajoute la clé API OpenAI dans .env.
5. Lance : npm start
6. Ouvre http://localhost:3000 dans Safari ou Chrome.

INSTALLATION SUR UN TÉLÉPHONE OU PARTAGE AVEC DES AMIS
Pour installer l'application depuis un vrai lien, il faut d'abord héberger ce projet sur un serveur HTTPS.
- iPhone : ouvrir le lien dans Safari, toucher Partager, puis « Sur l'écran d'accueil ».
- Android : ouvrir le lien dans Chrome, puis choisir « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- Mac : ouvrir le lien dans Chrome ou un navigateur compatible, puis utiliser l'option d'installation si elle est proposée.

IMPORTANT — CE QUI RESTE À DÉVELOPPER
Le ZIP source montre que les comptes, les demandes d'amis réelles, les groupes synchronisés, la validation admin et les appels vocaux multipersonnes ne sont pas encore implémentés. Les écrans correspondants sont actuellement des espaces de présentation.
La PWA ne rend pas à elle seule ces fonctions opérationnelles.
Avant toute mise en ligne publique, il faut ajouter une vraie authentification, une base de données, des règles d'accès administrateur, une protection anti-abus et une configuration serveur sécurisée.
La clé OpenAI doit rester dans le fichier .env côté serveur et ne doit jamais être publiée dans le navigateur ou dans le ZIP partagé.
L'utilisation de l'API OpenAI peut entraîner des frais. Demande à un parent/titulaire de compte de gérer la clé et les dépenses.


MISE EN LIGNE AVEC RENDER
Le fichier render.yaml prépare le déploiement sur Render :
1. Dépose le projet dans un dépôt GitHub.
2. Dans Render, choisis New > Blueprint et connecte le dépôt.
3. Render détectera render.yaml et créera le service web.
4. Dans les variables d'environnement du service, ajoute OPENAI_API_KEY.
5. Déploie, puis teste l'adresse HTTPS fournie par Render.

IMPORTANT : un parent/titulaire de compte doit gérer le compte d'hébergement,
la clé API et les éventuels frais. Ne publie jamais le fichier .env ou la clé API.
Le service limite les requêtes à 10 par adresse IP sur 15 minutes.
Cette limite est une protection de base, pas un système complet anti-abus.
