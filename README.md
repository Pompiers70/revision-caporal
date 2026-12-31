# Objectif caporal

Application de révision pour le concours de caporal de sapeur-pompier professionnel 2027 : QCM, concours blancs, suivi du niveau, programme de sport et bibliothèque de guides.

## Ajouter un guide

Seulement des guides nationaux publics. Jamais un document interne d'un SDIS : ce dépôt est public.

1. Vérifier le PDF : bon guide, bonne édition (comparer avec `GTOS`, `GDOS` et `PSES` dans `index.html`).
2. Lancer `python3 outils/ajouter-guide.py fichier.pdf=Nom-Attendu.pdf`. Le script crée la couverture et le texte de recherche, et met à jour `guides/index.json`.
3. Comparer les questions qui citent ce guide (constante `Q`, clé de document dans `DOC`) avec le texte du PDF : réponse, explication et numéro de page. Corriger si besoin, sans changer l'ordre des questions.
4. Augmenter `VER` dans `index.html` et la version dans `version.json` (les deux identiques) : l'appli propose alors la mise à jour.
5. Commit et push sur `main`.

Photos : Wikimedia Commons, auteurs cités sous chaque photo. Lecteur PDF : PDF.js (licence Apache 2.0).
