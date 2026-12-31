# Objectif caporal

Application de révision pour le concours de caporal de sapeur-pompier professionnel 2027 : QCM, concours blancs, suivi du niveau, programme de sport et bibliothèque de guides.

## Ajouter un guide

Seulement des guides nationaux publics. Jamais un document interne d'un SDIS : ce dépôt est public.

1. Vérifier le PDF : bon guide, bonne édition (comparer avec `GTOS`, `GDOS` et `PSES` dans `index.html`).
2. Lancer `python3 outils/ajouter-guide.py fichier.pdf=Nom-Attendu.pdf`. Le script crée la couverture et le texte de recherche, et met à jour `guides/index.json`.
3. Comparer les questions qui citent ce guide (constante `Q`, clé de document dans `DOC`) avec le texte du PDF : réponse, explication et numéro de page. Corriger si besoin, sans changer l'ordre des questions.
4. Créer de nouvelles questions sur le guide ajouté (GDO, GTO ou PSE nationaux seulement, jamais un document départemental). Niveau équipier et concours de caporal. Pour chacune : bonne réponse, distracteurs crédibles, explication courte, clé du guide et page du PDF. Garder un extrait exact du guide par question et vérifier par script qu'il se trouve bien à la page citée. Les ajouter à la fin de `Q`, sans changer l'ordre des autres, puis dire à l'utilisateur combien de questions ont été ajoutées.
5. Augmenter `VER` dans `index.html` et la version dans `version.json` (les deux identiques) : l'appli propose alors la mise à jour.
6. Commit et push sur `main`.

Photos : Wikimedia Commons, auteurs cités sous chaque photo. Lecteur PDF : PDF.js (licence Apache 2.0).

Vidéos des gestes (`gestes/`) : animations [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d), domaine public (CC0). Étirements, échauffement et corde à sauter : créés pour l'appli avec le même moteur, source dans `outils/gestes/ex_moi.js`.

## Comptes

Projet Supabase « objectif-caporal » (Paris). Identifiant et mot de passe, sans adresse mail : l'identifiant devient `identifiant@objectif-caporal.invalid`. Table `progressions` (une ligne par compte, chacun ne lit que la sienne), fonction `compte` pour créer et supprimer. Le numéro `rev` empêche un téléphone d'écraser l'autre ; `fusion()` réunit les deux. La clé dans `index.html` est publique. Ne jamais mettre une clé secrète dans ce dépôt.
