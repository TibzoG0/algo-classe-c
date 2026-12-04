# Algos de la classe - Langage C

Tous les exercices et algorithmes du cours de langage C, rangés par jour, avec pour chacun un petit résumé et un conseil.

**Site en ligne : https://tibzog0.github.io/algo-classe-c/**

Le site se met à jour tout seul : il suffit d'ajouter ou de modifier des fichiers dans le dossier `algos/` (voir plus bas).

---

## Sommaire

1. [Les algos par jour](#les-algos-par-jour)
2. [Ajouter ou modifier du code (depuis GitHub, sans rien installer)](#ajouter-ou-modifier-du-code-depuis-github-sans-rien-installer)
3. [Les règles de nommage](#les-règles-de-nommage)
4. [Ajouter un résumé et un conseil (optionnel)](#ajouter-un-résumé-et-un-conseil-optionnel)
5. [Avec Git sur ton PC](#avec-git-sur-ton-pc)
6. [Compiler et lancer un algo](#compiler-et-lancer-un-algo)
7. [L'astuce du prof : penser « tant que », pas « jusqu'à »](#lastuce-du-prof--penser--tant-que--pas--jusquà-)
8. [Organisation du dépôt](#organisation-du-dépôt)

---

## Les algos par jour

<!-- Cette table est générée automatiquement par build.js : ne la modifie pas à la main. -->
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

## Ajouter ou modifier du code (depuis GitHub, sans rien installer)

Il faut d'abord avoir accepté l'invitation reçue par mail (sinon les boutons d'ajout n'apparaissent pas).

### Cas 1 : ajouter un nouveau jour de cours (nouveau dossier)

1. Ouvre le dossier [`algos/`](algos/).
2. Clique sur **Add file**, puis **Create new file**.
3. Dans la case du nom, tape le nom du dossier, puis `/`, puis le nom du fichier.
   Exemple : `2026-12-11_recursivite/factorielle-recursive.c`
   (le `/` crée le dossier automatiquement).
4. Colle ton code dans la grande zone de texte.
5. Clique sur **Commit changes**, puis encore sur **Commit changes** dans la fenêtre qui s'ouvre.

Pour ajouter d'autres fichiers dans ce nouveau dossier, suis le cas 2.

Autre méthode : sur ton PC, prépare un dossier `2026-12-11_recursivite` avec tes `.c` dedans, puis dans `algos/` clique sur **Add file**, **Upload files** et fais glisser le dossier entier.

### Cas 2 : ajouter un fichier dans un jour qui existe déjà

1. Ouvre `algos/`, puis le dossier du jour (par exemple `2026-12-04_tableaux`).
2. Clique sur **Add file**, puis **Upload files**.
3. Fais glisser ton ou tes fichiers `.c` / `.h`.
4. Clique sur **Commit changes**.

### Cas 3 : modifier un fichier existant

1. Ouvre le fichier sur GitHub.
2. Clique sur l'icône **crayon** (Edit this file) en haut à droite du code.
3. Fais tes modifications.
4. Clique sur **Commit changes**.

### Et après ?

Il n'y a rien d'autre à faire. 1 à 2 minutes plus tard, le site et le tableau ci-dessus sont à jour.
Pour suivre : onglet **Actions** en haut du dépôt. Un rond vert = c'est en ligne. Une croix rouge = il y a eu un problème (préviens Thibaud).

### Ce qu'il ne faut pas toucher

- Le dossier `site/` et le fichier `build.js` : ils fabriquent le site, tout est automatique.
- Le tableau « Les algos par jour » de ce README : il est réécrit à chaque mise à jour.
- Le dossier `.github/` : c'est ce qui publie le site.

---

## Les règles de nommage

**Dossier d'un jour :** `AAAA-MM-JJ_theme`

- la date d'abord, au format année-mois-jour : `2026-12-11` (c'est ce qui trie les jours sur le site) ;
- puis un tiret bas `_` ;
- puis le thème en minuscules, mots séparés par des tirets : `recursivite`, `chaines-de-caracteres`.

| Correct | Incorrect | Pourquoi |
|---------|-----------|----------|
| `2026-12-11_recursivite` | `11-12-2026_recursivite` | la date doit commencer par l'année |
| `2026-12-11_tri-a-bulles` | `2026-12-11 Tri à bulles` | pas d'espaces ni d'accents |
| `2026-12-11_pointeurs` | `pointeurs` | sans date, le dossier n'apparaît pas sur le site |

**Fichiers :** en minuscules, mots séparés par des tirets, extension `.c` ou `.h`.
Exemple : `recherche-dichotomique.c`. Évite les noms comme `main.c` ou `Source.c` : sur le site, on ne saurait pas ce que c'est.
Seuls les fichiers `.c` et `.h` apparaissent sur le site.

Exception : si un fichier est inclus par un autre (`#include "tableau3.h"`), garde exactement le nom utilisé dans le `#include`, sinon le projet ne compile plus.

---

## Ajouter un résumé et un conseil (optionnel)

Sans rien faire, le titre affiché sur le site est déduit du nom du fichier.
Pour afficher un vrai titre, un résumé et un conseil, ajoute (ou modifie) le fichier `descriptions.json` dans le dossier du jour :

```json
{
  "factorielle-recursive.c": {
    "title": "Factorielle récursive",
    "desc": "Calcule n! en appelant la fonction elle-même.",
    "tip": "Toujours prévoir le cas d'arrêt (n == 0), sinon la fonction ne s'arrête jamais."
  }
}
```

Attention à la syntaxe : guillemets droits `"`, une virgule entre deux fichiers, pas de virgule après le dernier.

---

## Avec Git sur ton PC

```bash
git clone https://github.com/TibzoG0/algo-classe-c.git
cd algo-classe-c
# ajoute tes fichiers dans algos/AAAA-MM-JJ_theme/
git pull
git add .
git commit -m "Ajout du cours du 11/12"
git push
```

Fais toujours `git pull` avant `git push` : le site modifie lui-même ce README à chaque mise à jour.
Si Node.js est installé, `node build.js` permet de voir le site en local (ouvre `site/index.html`), mais ce n'est pas obligatoire.

---

## Compiler et lancer un algo

Sur le site, le bouton **Ouvrir dans un compilateur** ouvre le code dans Compiler Explorer, prêt à compiler.

Sur ton PC, avec gcc :

```bash
gcc algos/2026-11-06_bases-du-c/08-imc.c -o imc -lm
./imc
```

- `-lm` sert à lier la bibliothèque mathématique (`math.h`) : utile pour `pow`, `sqrt`, `sin`...
- Pour un projet en plusieurs fichiers (comme `2026-12-04_tableau-modulaire`), compile tous les `.c` ensemble :
  `gcc *.c -o programme`
- Avec Visual Studio ou Code::Blocks : crée un projet, ajoute le ou les fichiers, puis lance.

---

## L'astuce du prof : penser « tant que », pas « jusqu'à »

En algorithmique on écrit souvent **répéter ... jusqu'à (condition)**. Mais en C, **« jusqu'à » n'existe pas** : il n'y a que des boucles **« tant que »** (`while` et `do ... while`).
L'astuce : on garde la même boucle et on **inverse la condition**.

| En algo | En C |
|---------|------|
| répéter ... **jusqu'à** (`x == 0`) | `do { ... } while (x != 0);` |
| répéter ... **jusqu'à** (`n >= 10`) | `do { ... } while (n < 10);` |
| répéter ... **jusqu'à** (`ok == 1 ET essais > 3`) | `do { ... } while (ok != 1 \|\| essais <= 3);` |

Pour inverser : `==` devient `!=`, `<` devient `>=`, `>` devient `<=`, et `ET` (`&&`) devient `OU` (`||`) en inversant chaque morceau.
Dans le doute, écris simplement `while (!(condition))`.

---

## Organisation du dépôt

```
algo-classe-c/
├── algos/                     les algorithmes, un dossier par jour
│   └── AAAA-MM-JJ_theme/
│       ├── *.c, *.h           le code
│       └── descriptions.json  résumés et conseils (optionnel)
├── Cours/                     supports du cours (PDF, Word, memento...)
├── site/                      le site web (généré, ne pas modifier)
├── build.js                   fabrique le site et le tableau du README
└── .github/workflows/         publication automatique du site
```

Les supports de cours (polycopiés, cahiers d'exercices, memento) sont dans [`Cours/`](Cours/).
