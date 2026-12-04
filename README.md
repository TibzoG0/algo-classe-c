# 🧮 Algos de la classe — Langage C

> Tous les exercices et algorithmes du cours de **langage C**, rangés par jour de téléchargement, avec pour chacun un résumé et un conseil.

🌐 **Site en ligne :** `https://<ton-pseudo>.github.io/algo-classe-c/`
*(remplace `<ton-pseudo>` une fois GitHub Pages activé — voir plus bas)*

---

## 📅 Les algos par jour

<!-- Cette table est générée automatiquement par build.js — ne la modifie pas à la main. -->
<!-- ALGOS:START -->
| Jour | Thème | Nb | Algorithmes |
|------|-------|----|-------------|
| **4 décembre 2026** | Tableaux | 2 | `Tableau : menu avec tri`, `Tableau : menu complet` |
| **4 décembre 2026** | Tableau modulaire | 5 | `Fonctions de gestion du tableau`, `Menu principal (projet modulaire)`, `Saisie clavier robuste (fonctions)`, `En-tête : prototypes de saisie`, `En-tête : prototypes du tableau` |
| **30 novembre 2026** | Fonctions et procedures | 2 | `Mêmes fonctions, avec prototypes`, `Factorielle, sommes et proba (fonctions)` |
| **17 novembre 2026** | TVA et conversion | 2 | `Calcul de TVA (menu)`, `Conversion base → décimal` |
| **16 novembre 2026** | Binaire et bases | 3 | `Addition binaire`, `Base N → décimal`, `Binaire → décimal` |
| **12 novembre 2026** | Boucles et jeux | 3 | `Jeu du juste prix`, `Min, max et occurrences`, `Table de multiplication` |
| **6 novembre 2026** | Bases du C | 12 | `Types et variables`, `Division euclidienne et modulo`, `Cast / transtypage`, `Fonctions mathématiques (math.h)`, `Opérateurs logiques et booléens`, `Caractère : majuscule, minuscule ou autre`, `Pair ou impair`, `Calcul de l'IMC`, `Maximum de 4 nombres`, `Compteur avec pas`, `Série harmonique`, `Équation du second degré` |
<!-- ALGOS:END -->

---

## ▶️ Compiler et lancer un algo

Les programmes sont écrits en C standard. Avec **gcc** :

```bash
gcc algos/2026-11-06_bases-du-c/08-imc.c -o imc -lm
./imc
```

- `-lm` sert à lier la bibliothèque mathématique (`math.h`) — utile pour `pow`, `sqrt`, `sin`…
- Sous **Code::Blocks** ou un IDE : ouvre le `.c` et clique sur *Build & Run*.
- Sous **Windows** sans IDE : installe [MinGW](https://www.mingw-w64.org/) puis utilise `gcc` dans le terminal.

---

## ➕ Ajouter un nouveau cours

Zéro HTML à toucher, tout est automatique :

1. Crée un dossier `algos/AAAA-MM-JJ_theme/` (ex. `algos/2026-12-11_recursivite/`).
2. Dépose tes fichiers `.c` dedans.
3. *(Optionnel)* ajoute un `descriptions.json` pour les résumés et conseils :
   ```json
   {
     "mon-algo.c": {
       "title": "Titre lisible",
       "desc": "Ce que fait l'algo en une phrase.",
       "tip": "Un conseil utile."
     }
   }
   ```
   Sans ce fichier, le titre est déduit du nom du fichier.
4. Lance `node build.js` (met à jour le site **et** la table ci-dessus), puis pousse :
   ```bash
   git add . && git commit -m "Ajout du cours du 11/12" && git push
   ```

La GitHub Action régénère et redéploie le site toute seule à chaque `push`.

---

## 🗂️ Structure du dépôt

```
algo-classe-c/
├── algos/                  # les algorithmes, un dossier par jour
│   └── AAAA-MM-JJ_theme/
│       ├── *.c             # le code (jamais modifié)
│       └── descriptions.json   # résumés + conseils (optionnel)
├── Cours/                  # supports du cours (PDF, docx, memento…)
├── site/                   # le site web (index.html, style.css, app.js + manifest.js généré)
├── build.js                # génère le site et la table du README depuis algos/
└── .github/workflows/      # déploiement automatique sur GitHub Pages
```

## 📚 Supports de cours

Les PDF, polycopiés et mementos sont dans le dossier [`Cours/`](Cours/) (dates non triées : ce sont des supports de référence, pas des algos datés).

---

*Dépôt pédagogique — le code des `.c` est conservé tel quel, seuls les noms de fichiers ont été clarifiés.*
