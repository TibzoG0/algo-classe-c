# Algos de la classe - Langage C

Tous les codes du cours de langage C, rangés par jour, et les exercices du cahier, rangés par feuille et par numéro. Chaque fichier a un petit résumé et un conseil.

**Site en ligne : https://tibzog0.github.io/algo-classe-c/**

Sur le site, l'explorateur ressemble à celui de Visual Studio, et chaque programme peut être modifié et exécuté directement dans la page (bouton **Exécuter**, avec une zone pour taper les entrées clavier).

Le site se met à jour tout seul : il suffit d'ajouter ou de modifier des fichiers dans `algos/` ou `exercices/` (voir plus bas).

---

## Sommaire

1. [Les algos par jour](#les-algos-par-jour)
2. [Les exercices du cahier](#les-exercices-du-cahier)
3. [Ajouter ou modifier du code (depuis GitHub, sans rien installer)](#ajouter-ou-modifier-du-code-depuis-github-sans-rien-installer)
4. [Les règles de nommage](#les-règles-de-nommage)
5. [Ajouter un résumé et un conseil (optionnel)](#ajouter-un-résumé-et-un-conseil-optionnel)
6. [Avec Git sur ton PC](#avec-git-sur-ton-pc)
7. [Compiler et lancer un algo](#compiler-et-lancer-un-algo)
8. [L'astuce du prof : penser « tant que », pas « jusqu'à »](#lastuce-du-prof--penser--tant-que--pas--jusquà-)
9. [Organisation du dépôt](#organisation-du-dépôt)

---

## Les algos par jour

<!-- Cette table est générée automatiquement par build.js : ne la modifie pas à la main. -->
<!-- ALGOS:START -->
| Jour | Thème | Fichiers |
|------|-------|----------|
| **4 décembre 2026** | Tableaux | `tableau-menu-avec-tri.c`, `tableau-menu.c` |
| **4 décembre 2026** | Tableau modulaire | `fonctions-tableau.c`, `menu-tableau-modulaire.c`, `saisie.c`, `saisie.h`, `tableau3.h` |
| **30 novembre 2026** | Fonctions et procédures | `factorielle-avec-prototypes.c`, `factorielle-et-procedures.c` |
| **17 novembre 2026** | TVA et conversion | `calcul-tva-multichoix.c`, `conversion-base-vers-decimal.c` |
| **16 novembre 2026** | Binaire et bases | `addition-binaire.c`, `baseN-vers-decimal.c`, `binaire-vers-decimal.c` |
| **12 novembre 2026** | Boucles et jeux | `juste-prix.c`, `min-max-occurrences.c`, `table-multiplication.c` |
| **6 novembre 2026** | Bases du C | `01-types-et-variables.c`, `02-division-et-modulo.c`, `03-cast-transtypage.c`, `04-fonctions-math.c`, `05-operateurs-logiques.c`, `06-caractere-maj-min.c`, `07-pair-ou-impair.c`, `08-imc.c`, `09-maximum-4-nombres.c`, `10-compteur-avec-pas.c`, `11-serie-harmonique.c`, `12-equation-second-degre.c` |
<!-- ALGOS:END -->

---

## Les exercices du cahier

Les numéros sont ceux du cahier d'exercices (dossier `Cours/`). Un dossier par exercice, rangé dans le dossier de sa feuille.

<!-- Cette table est générée automatiquement par build.js : ne la modifie pas à la main. -->
<!-- EXOS:START -->
| Exercice | Feuille | Fichiers |
|----------|---------|----------|
| **10 chercheur-d-or** | Feuille 1 · Entrées sorties | `chercheur-d-or.c` |
| **11 bassin** | Feuille 1 · Entrées sorties | `bassin.c` |
| **18 mecanique** | Feuille 1 · Entrées sorties | `mecanique.c` |
| **21 absolu** | Feuille 2 · Conditionnelles | `absolu.c` |
| **23 maximum** | Feuille 2 · Conditionnelles | `maximum.c` |
| **31 caractere** | Feuille 3 · Conditionnelles imbriquées | `caractere.c` |
| **36 imc** | Feuille 3 · Conditionnelles imbriquées | `imc.c` |
| **40 compteurwhile** | Feuille 4 · Itératives et répétitives | `compteurwhile.c` |
| **43 saisiecontroleewhile** | Feuille 4 · Itératives et répétitives | `saisie-controlee-while.c` |
| **44 saisiecontroleedowhile** | Feuille 4 · Itératives et répétitives | `saisie-controlee-do-while.c` |
| **46 minmax** | Feuille 4 · Itératives et répétitives | `minmax.c` |
| **47 justeprix** | Feuille 4 · Itératives et répétitives | `juste-prix.c` |
| **48 tablewhile** | Feuille 4 · Itératives et répétitives | `table-while.c` |
| **49 integrale** | Feuille 4 · Itératives et répétitives | `integrale.c` |
| **412 base2to10** | Feuille 4 · Itératives et répétitives | `base2-vers-base10.c` |
| **412 basento10** | Feuille 4 · Itératives et répétitives | `baseN-vers-base10.c` |
| **414 sommebinaire** | Feuille 4 · Itératives et répétitives | `somme-binaire.c` |
| **50 tvamultichoix** | Feuille 5 · Structures de choix | `tva-multichoix.c` |
| **51 factosomme** | Feuille 5 · Structures de choix | `factosomme.c` |
| **52 jeu-de-des** | Feuille 5 · Structures de choix | `jeu-de-des.c` |
| **53 format-date** | Feuille 5 · Structures de choix | `format-date.c` |
| **54 operlit** | Feuille 5 · Structures de choix | `operation-litterale.c` |
| **55 operlit2** | Feuille 5 · Structures de choix | `operation-litterale-2.c` |
| **63 automodif** | Feuille 6 · Boucles | `automodif.c` |
| **74 balle** | Feuille 7 · Modules et procédures | `balle.c` |
| **79 science** | Feuille 7 · Modules et procédures | `science.c`, `science.h` |
| **100 exotableaupoint** | Feuille 10 · Tableaux tris et recherches | `exo-tableau.c` |
| **104 tribulleseqetdico** | Feuille 10 · Tableaux tris et recherches | `recherche-dichotomique.c` |
<!-- EXOS:END -->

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

### Cas 4 : ajouter un exercice du cahier

1. Ouvre le dossier [`exercices/`](exercices/), puis le dossier de la feuille (par exemple `feuille-04_iteratives-et-repetitives`).
   Si la feuille n'existe pas encore, crée-la comme au cas 1 : `feuille-08_recursivite/80_demorecurs/demo-recursivite.c`
2. Clique sur **Add file**, puis **Create new file**.
3. Tape le numéro et le nom de l'exercice, puis `/`, puis le nom du fichier.
   Exemple : `45_repetracine/repet-racine.c`
4. Colle ton code, puis **Commit changes**.

Si l'exercice existe déjà, tu peux ajouter ta version dans le même dossier avec un autre nom de fichier, par exemple `minmax-version-hugo.c`.

### Et après ?

Il n'y a rien d'autre à faire. 1 à 2 minutes plus tard, le site et le tableau ci-dessus sont à jour.
Pour suivre : onglet **Actions** en haut du dépôt. Un rond vert = c'est en ligne. Une croix rouge = il y a eu un problème (préviens Thibaud).

### Ce qu'il ne faut pas toucher

- Le dossier `site/` et le fichier `build.js` : ils fabriquent le site, tout est automatique.
- Les tableaux « Les algos par jour » et « Les exercices du cahier » de ce README : il est réécrit à chaque mise à jour.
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

**Dossier d'une feuille d'exercices :** `feuille-NN_theme`, par exemple `feuille-04_iteratives-et-repetitives` (numéro de la feuille sur 2 chiffres).

**Dossier d'un exercice :** `NUM_nom`, avec le numéro du cahier puis le nom, par exemple `46_minmax` ou `412_base2to10`.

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

Sur le site, ouvre le fichier puis clique sur **Exécuter** (ou Ctrl + Entrée) :

- si le programme utilise `scanf`, tape d'abord les valeurs dans la zone **Entrées clavier**, une par ligne, dans l'ordre où le programme les demande ;
- pour un menu, termine par le choix « Quitter », sinon le programme tourne dans le vide et finit par être arrêté ;
- **Modifier** permet de changer le code pour tester une idée : rien n'est enregistré sur GitHub, et **Code d'origine** remet le code de départ ;
- les programmes qui utilisent `windows.h` (comme la balle de l'exercice 74) ne marchent que dans Visual Studio.

Le code est compilé par Compiler Explorer (gcc 14.2). Le bouton **Ouvrir dans Compiler Explorer** ouvre le même code sur leur site.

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
├── algos/                     les codes vus en cours, un dossier par jour
│   └── AAAA-MM-JJ_theme/
│       ├── *.c, *.h           le code
│       └── descriptions.json  résumés et conseils (optionnel)
├── exercices/                 les exercices du cahier
│   └── feuille-NN_theme/
│       └── NUM_nom/           un dossier par exercice (.c, .h, descriptions.json)
├── Cours/                     supports du cours (PDF, Word, memento...)
├── site/                      le site web (généré, ne pas modifier)
├── build.js                   fabrique le site et les tableaux du README
└── .github/workflows/         publication automatique du site
```

Les supports de cours (polycopiés, cahiers d'exercices, memento) sont dans [`Cours/`](Cours/).
