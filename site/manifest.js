window.ALGO_DATA = {
  "generatedAt": "2026-12-04T15:16:58.758Z",
  "totalFiles": 58,
  "projects": [
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-12-04_tableaux",
      "title": "Tableaux",
      "badge": "4 décembre 2026",
      "short": "4 décembre",
      "files": [
        {
          "file": "tableau-menu-avec-tri.c",
          "ext": "c",
          "title": "Tableau : menu avec tri",
          "desc": "Même menu que l'exercice précédent, complété par une fonction swapper() et un tri par sélection (choix 8).",
          "tip": "Le tri réutilise swapper(i, j, element) : factoriser l'échange dans une fonction évite les répétitions.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\n#include <time.h>\r\n\r\nvoid swapper(int x, int y, int tab[])\r\n{\r\n    int tempo;\r\n    tempo = tab[x];\r\n    tab[x]=tab[y];\r\n    tab[y]= tempo;\r\n}\r\n\r\nint main()\r\n{\r\n    srand(time(NULL));\r\n    int choix, dernier = 0, num, somme, maxi, mini,premier;\r\n    int element[100],index1,index2;\r\n    // alimenter mon tableau de valeur aléatoires\r\n    for(int i = 0; i <= 49; i++)\r\n    {\r\n        element[i]= (rand()%1000)+1;\r\n        dernier=i;\r\n    }\r\n\r\n    while(choix != 10)\r\n    {\r\nprintf(\"Afficher le nieme element : Taper 1 \\n\");\r\nprintf(\"Afficher les nombres pairs : Taper 2  \\n\");\r\nprintf(\"Afficher la somme des éléments : Taper 3  \\n\");\r\nprintf(\"Afficher les valeurs maxi et mini : Taper 4  \\n\");\r\nprintf(\"Insérer un élément en queue : Taper 5  \\n\");\r\nprintf(\"Afficher les nombres premiers : Taper 6 \\n\");\r\nprintf(\"Inverser deux valeurs dans le tableau à partir de leur place : Taper 7 \\n\");\r\nprintf(\"Trier le tableau et afficher la liste : Taper 8 \\n\");\r\nprintf(\"Afficher la liste : Taper 9 \\n\");\r\nprintf(\"Pour quitter : Taper 10 \\n\");\r\n\r\n        scanf(\"%d\",&choix);\r\n        switch(choix)\r\n        {\r\n        case 1 :\r\n            printf(\"Entrer le numero de l'element : \");\r\n            scanf(\"%d\", &num);\r\n            if (num > dernier)\r\n                printf(\"Overflow : depassemenent de capacité....\\n\\n\");\r\n            else\r\n                printf(\"Element %d est de  : %d \\n\\n\", num, element[num]);\r\n            break;\r\n        case 2 :\r\n            for(int j = 0; j <= dernier; j++)\r\n            {\r\n                if(element[j] % 2 == 0)\r\n                {\r\n                    printf(\"element %d est pair : %d\\n\", j, element[j]);\r\n                }\r\n\r\n            }\r\n\r\n\r\n            break;\r\n        case 3 :\r\n            somme = 0;\r\n            for(int j = 0; j <= dernier; j++)\r\n            {\r\n                somme = somme + element[j];\r\n\r\n            }\r\n            printf(\"La somme des elements est : %d\\n\\n\",somme);\r\n\r\n            break;\r\n        case 4 :\r\n\r\n            maxi = 0;\r\n            mini = 1001;\r\n            for(int j = 0; j <= dernier; j++)\r\n            {\r\n                 if(element[j]>maxi)\r\n                    {\r\n                        maxi=element[j];\r\n                    }\r\n                 if(element[j]<mini)\r\n                    {\r\n                        mini=element[j];\r\n                    }\r\n            }\r\n\r\n\r\n            printf(\"le nombre max sont : %d\\n\\n\",maxi);\r\n            printf(\"le nombre min sont : %d\\n\\n\",mini);\r\n            break;\r\n        case 5 :\r\n            dernier = dernier +1;\r\n            printf(\"saisir un element : \");\r\n            scanf (\"%d\", &maxi);\r\n            element[dernier]=maxi;\r\n            break;\r\n        case 6 :\r\n            for(int i = 0; i <= dernier; i++)\r\n            {\r\n                premier = 1;\r\n                for(int j=2 ; j < element[i];j++)\r\n                {\r\n                    if(element[i]%j == 0)\r\n                        premier = 0;\r\n                }\r\n                if(premier == 1)\r\n                    printf(\"element %d est %d est un nbre premier \\n\", i, element[i]);\r\n            }\r\n            break;\r\n        case 7 :\r\n            printf(\"Entrer la place du premier element : \");\r\n            scanf(\"%d\", &index1);\r\n            printf(\"Entrer la place du deuxieme element : \");\r\n            scanf(\"%d\", &index2);\r\n            printf(\"valeur AVANT swap de element %d : %d\\n\",index1, element[index1]);\r\n            printf(\"valeur AVANT swap de element %d : %d\\n\",index2, element[index2]);\r\n                swapper(index1,index2, element);\r\n            printf(\"valeur apres swap de element %d : %d\\n\",index1, element[index1]);\r\n            printf(\"valeur apres swap de element %d : %d\\n\\n\",index2, element[index2]);\r\n\r\n            break;\r\n        case 8 :\r\n\r\n            for(int i= 0; i <= dernier-1;i++)\r\n            {\r\n                for(int j = i+1; j<=dernier; j++)\r\n                {\r\n                    if(element[i]> element[j])\r\n                    {\r\n                        swapper(i,j, element);\r\n                    }\r\n                }\r\n            }\r\n\r\n            break;\r\n        case 9 :\r\n            for(int i = 0; i <= dernier ; i++)\r\n                printf(\"element %d est de  : %d \\n\", i, element[i]);\r\n            break;\r\n        case 10 :\r\n                    printf(\"Merci de votre visite...\\n\");\r\n            break;\r\n        default :\r\n                    printf(\"Erreur de saisie\\n\");\r\n            break;\r\n        }\r\n    }\r\n    return 0;\r\n}\r\n",
          "lines": 151
        },
        {
          "file": "tableau-menu.c",
          "ext": "c",
          "title": "Tableau : menu complet",
          "desc": "Remplit un tableau de 50 valeurs aléatoires et propose un menu : nième élément, nombres pairs, somme, min/max, insertion en queue, nombres premiers, échange de deux cases.",
          "tip": "Dans certains printf, &d est une faute de frappe pour %d — à corriger pour un affichage correct.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\r\n#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\n#include <time.h>\r\n\r\nint main()\r\n{\r\n    srand(time(NULL));\r\n    int i = 0;\r\n    int a, b, temp;\r\n    int choix = 0, dernier = 0, num, somme, max, min, premier, d;\r\n    int element[100];\r\n    // alimenter mon tableau de valeur aléatoires\r\n    for(int i = 0; i <= 49; i++)\r\n    {\r\n        element[i]= (rand()%1000)+1;\r\n        dernier=i;\r\n    }\r\n\r\n    while(choix != 10)\r\n    {\r\nprintf(\"Afficher le nieme element : Taper 1 \\n\");\r\nprintf(\"Afficher les nombres pairs : Taper 2  \\n\");\r\nprintf(\"Afficher la somme des éléments : Taper 3  \\n\");\r\nprintf(\"Afficher les valeurs maxi et mini : Taper 4  \\n\");\r\nprintf(\"Insérer un élément en queue : Taper 5  \\n\");\r\nprintf(\"Afficher les nombres premiers : Taper 6 \\n\");\r\nprintf(\"Inverser deux valeurs dans le tableau à partir de leur place : Taper 7 \\n\");\r\nprintf(\"Trier le tableau et afficher la liste : Taper 8 \\n\");\r\nprintf(\"Afficher la liste : Taper 9 \\n\");\r\nprintf(\"Pour quitter : Taper 10 \\n\");\r\n\r\n        scanf(\"%d\",&choix);\r\n        switch(choix)\r\n        {\r\n        case 1 :\r\n            printf(\"Entrer le numero de l'element : \");\r\n            scanf(\"%d\", &num);\r\n            if (num > dernier)\r\n                printf(\"Overflow : depassemenent de capacité....\\n\\n\");\r\n            else\r\n                printf(\"element %d est de  : %d \\n\\n\", num, element[num]);\r\n\r\n\r\n            break;\r\n        case 2 :\r\n            printf(\"\\n\");\r\n            printf(\"les nombres pairs : \\n\");\r\n            for (i = 0; i <= dernier; i++)\r\n            {\r\n                if (element[i] % 2 == 0)\r\n                    printf(\"%d \", element[i]);\r\n            }\r\n            printf(\"\\n\");\r\n            printf(\"\\n\");\r\n            break;\r\n        case 3 :\r\n            printf(\"\\n\");\r\n            somme = 0;\r\n            for (i = 0; i <= dernier; i++)\r\n            {\r\n                somme = somme + element[i];\r\n            }\r\n            printf(\"La somme des elements est : &d \\n\\n\", somme);\r\n            break;\r\n        case 4 :\r\n            max = element[0];\r\n            min = element[0];\r\n            for (i = 1; i <= dernier; i++)\r\n            {\r\n                if (element[i] > max)\r\n                    max = element[i];\r\n                if (element[i] < min)\r\n                    min = element[i];\r\n            }\r\n            printf(\"La valeur min du tableau est : &d \\n\\n\", min);\r\n            printf(\"La valeur max du tableau est : &d \\n\\n\", max);\r\n            break;\r\n        case 5 :\r\n            if (dernier == 99)\r\n            {\r\n                printf(\"Overflow : le tableau est plein \\n\\n\");\r\n            }\r\n            else\r\n            {\r\n                printf(\"Entrer la valeur a ajouter : \");\r\n                scanf(\"%d\", &num);\r\n                dernier = dernier + 1;\r\n                element[dernier] = num;\r\n                printf(\"La valeur %d a ete ajoutee a la place %d \\n\\n\", num, dernier);\r\n            }\r\n            break;\r\n        case 6:\r\n            printf(\"Les nombres premiers : \");\r\n            for (i = 0; i <= dernier; i++)\r\n            {\r\n                premier = 1;\r\n\r\n                if (element[i] < 2)\r\n                {\r\n                    premier = 0;\r\n                }\r\n\r\n                for (d = 2; d < element[i]; d++)\r\n                {\r\n                    if (element[i] % d == 0)\r\n                    {\r\n                        premier = 0;\r\n                    }\r\n                }\r\n\r\n                if (premier == 1)\r\n                {\r\n                    printf(\"%d \", element[i]);\r\n                }\r\n            }\r\n            printf(\"\\n\\n\");\r\n            break;\r\n        case 7 :\r\n            printf(\"Entrer la premiere place : \");\r\n            scanf(\"%d\", &a);\r\n            printf(\"Entrer la deuxieme place : \");\r\n            scanf(\"%d\", &b);\r\n\r\n            if (a > dernier)\r\n                printf(\"Overflow : depassement de capacite....\\n\\n\");\r\n            else if (b > dernier)\r\n                printf(\"Overflow : depassement de capacite....\\n\\n\");\r\n            else\r\n            {\r\n                temp = element[a];\r\n                element[a] = element[b];\r\n                element[b] = temp;\r\n                printf(\"Inversion faite \\n\\n\");\r\n            }\r\n            break;\r\n        case 8 :\r\n            break;\r\n        case 9 :\r\n            for(int i = 0; i <= dernier ; i++)\r\n                printf(\"element %d est de  : %d \\n\", i, element[i]);\r\n            break;\r\n        case 10 :\r\n                    printf(\"Merci de votre visite...\\n\");\r\n            break;\r\n        default :\r\n                    printf(\"Erreur de saisie\\n\");\r\n            break;\r\n        }\r\n    }\r\n    return 0;\r\n}\r\n",
          "lines": 154
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-12-04_tableau-modulaire",
      "title": "Tableau modulaire",
      "badge": "4 décembre 2026",
      "short": "4 décembre",
      "files": [
        {
          "file": "fonctions-tableau.c",
          "ext": "c",
          "title": "Fonctions de gestion du tableau",
          "desc": "Les définitions des fonctions du projet : remplissage aléatoire (init), tri par sélection (trier), insertion triée, suppression avec compression, affichage, recherche séquentielle (cherche) et recherche dichotomique (recherchedico).",
          "tip": "La recherche dichotomique est bien plus rapide que la séquentielle, mais elle exige que le tableau soit déjà trié.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <time.h>\r\n#include \"tableau3.h\"\r\n\r\nvoid swapper(int x , int y , int element[])\r\n{\r\n    int tempo;\r\n    tempo = element[x];\r\n    element[x]=element[y];\r\n    element[y]=tempo;\r\n}\r\n\r\nvoid init(int element[], int *dernier)\r\n{\r\n    srand(time(NULL));\r\n    for(int i = 0; i<=49;i++)\r\n    {\r\n      element[i]= (rand()%1000)+1;\r\n      *dernier = i;\r\n    }\r\n}\r\nvoid trier(int element[] , int dernier)\r\n{\r\n    for(int i = 0; i<= dernier-1; i++)\r\n    {\r\n        for(int j = i+1; j<=dernier; j++ )\r\n        {\r\n            if(element[i] > element[j])\r\n            {\r\n                swapper(i, j, element);\r\n            }\r\n        }\r\n    }\r\n\r\n\r\n}\r\nvoid lister(int element[] , int dernier)\r\n{\r\n    for(int i = 0; i<=dernier;i++)\r\n    {\r\n      printf(\"element %d : %d \\n\",i,element[i]);\r\n\r\n    }\r\n}\r\nvoid afficheelem(int element[] , int dernier)\r\n{\r\n    int indice;\r\n    printf(\"Entrer indice d'un element : \");\r\n    scanf(\"%d\", &indice);\r\n    if( indice > dernier)\r\n    {\r\n        printf(\"Overflow\\n\\n\");\r\n    }\r\n    else\r\n    {\r\n        printf(\"element %d : %d \\n\\n\",indice,element[indice]);\r\n    }\r\n}\r\nvoid inserer(int valeur, int element[],int *dernier)\r\n{\r\n    int index = 0;\r\n    while(valeur > element[index])\r\n    {\r\n        index++;\r\n    }\r\n    *dernier = *dernier + 1;\r\n    for(int i = *dernier; i >= index; i--)\r\n    {\r\n        element[*dernier]=element[*dernier-1];\r\n    }\r\n    element[index]= valeur;\r\n}\r\n\r\nvoid supprimer(int indice,int element[],int *dernier)\r\n{\r\n    for(int i = indice; i <= *dernier; i++)\r\n        element[i]= element[i+1];\r\n    *dernier = *dernier - 1;\r\n}\r\nint cherche(int valeur, int element[], int dernier)\r\n{\r\n    int index = 0;\r\n    while(valeur != element[index] && index <= dernier)\r\n    {\r\n        index++;\r\n    }\r\n    if(index > dernier)\r\n        index = -1;\r\n    return(index);\r\n}\r\n\r\nint recherchedico(int tableau[], int valeur,int dernier)\r\n{\r\n\r\n  int milieu;\r\n  int debut = 0;\r\n  int fin = dernier;\r\n  milieu = (fin - debut)/2;\r\n  while( debut != fin && debut != fin -1)\r\n  {\r\n      if( valeur >= tableau[milieu])\r\n          {\r\n              debut = milieu ;\r\n              milieu = ((fin - debut)/2)+milieu;\r\n          }\r\n      else\r\n          {\r\n          fin = milieu;\r\n          milieu = ((fin - debut)/2)+debut;\r\n          };\r\n\r\n  }\r\n    if(tableau[milieu]!=valeur)\r\n        milieu = -1;\r\n\r\n  return(milieu);\r\n}\r\n\r\n",
          "lines": 120
        },
        {
          "file": "menu-tableau-modulaire.c",
          "ext": "c",
          "title": "Menu principal (projet modulaire)",
          "desc": "Programme principal d'un projet « tableau » réparti sur plusieurs fichiers : il inclut tableau3.h et appelle les fonctions définies ailleurs (init, trier, insérer, supprimer, lister, recherche séquentielle et recherche dichotomique).",
          "tip": "Compile les deux .c ensemble : gcc menu-tableau-modulaire.c fonctions-tableau.c -o prog",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include \"tableau3.h\"\r\n\r\nint main()\r\n{\r\n        int element[100],choix =0, dernier, valeur, indice, place;\r\n        // initialise le tableau avec 50 entiers aléatoires de 1 à 1000\r\n        init(element, &dernier);\r\n\r\n        // je trie le tableau\r\n        trier(element , dernier);\r\n\r\n        /* 130 = é\r\n          133 = à\r\n          138 = è\r\n          135 = ç\r\n          136 = ê  */\r\n    while(choix != 10)\r\n    {\r\n        printf(\"Afficher le nieme %cl%cment : Taper 1  \\n\",130,130);\r\n        printf(\"Inserer un nouvel %cl%cment dans la liste tri%ce (%c sa place) : Taper 2 \\n\",130,130,130,133);\r\n       \tprintf(\"Supprimer un %cl%cment  dans la liste avec compression de la liste: Taper 3  \\n\",130,130);\r\n      \tprintf(\"Chercher un %cl%cment  de facon s%cquentielle et afficher sa place dans le tableau : Taper 4  \\n\",130,130,130);\r\n        printf(\"Chercher un %cl%cment  de facon dichotomique et afficher sa place dans le tableau : Taper 5 \\n\",130,130);\r\n        printf(\"Lister les %cl%cments  : Taper 6 \\n\",130,130);\r\n        printf(\"Afficher vrai ou faux si un nombre entre au clavier existe : Taper 7  \\n\");\r\n        printf(\"Pour quitter : Taper 9 \\n\");\r\n\r\n        printf(\"Votre choix : \");\r\n        scanf(\"%d\", &choix);\r\n        switch(choix)\r\n        {\r\n        case 1 :\r\n            afficheelem(element, dernier);\r\n            break ;\r\n        case 2 :\r\n            printf(\"Entre une nouvelle valeur : \");\r\n            scanf(\"%d\", &valeur);\r\n            inserer(valeur, element, &dernier);\r\n\r\n            break ;\r\n        case 3 :\r\n            printf(\"Entre indice d'une valeur  : \");\r\n            scanf(\"%d\", &indice);\r\n            //procedure\r\n            supprimer(indice, element, &dernier);\r\n\r\n            break ;\r\n        case 4 :\r\n            printf(\"Entre une nouvelle valeur : \");\r\n            scanf(\"%d\", &valeur);\r\n            //fonction\r\n            place = cherche(valeur, element, dernier);\r\n            if(place == -1)\r\n               printf(\"la valeur %d est inexistante \\n\\n\", valeur);\r\n            else\r\n               printf(\"La place de %d est : %d\\n\\n\", valeur, place);\r\n\r\n            break ;\r\n        case 5 :\r\n            printf(\"Entre une nouvelle valeur : \");\r\n            scanf(\"%d\", &valeur);\r\n            //fonction\r\n            place = recherchedico(element,valeur,dernier);\r\n\r\n            if(element[place] != valeur)\r\n               printf(\"la valeur %d est inexistante \\n\\n\", valeur);\r\n            else\r\n               printf(\"La place de %d est : %d\\n\\n\", valeur, place);\r\n            break ;\r\n        case 6 :\r\n            lister(element, dernier);\r\n\r\n            break ;\r\n        case 7 :\r\n\r\n\r\n            break ;\r\n ;\r\n        case 9 :\r\n           printf(\"Merci de votre visite...\\n\");\r\n            break ;\r\n\r\n        default :\r\n            printf(\"Erreur de saisie...\\n\");\r\n            break;\r\n        }\r\n    }\r\n    return 0;\r\n}\r\n",
          "lines": 92
        },
        {
          "file": "saisie.c",
          "ext": "c",
          "title": "Saisie clavier robuste (fonctions)",
          "desc": "Plusieurs façons de lire une saisie clavier proprement (getchar, fgets, vidage du buffer) et d'en extraire un entier ou un flottant.",
          "tip": "saisie3() avec fgets est la méthode la plus sûre ; vider le buffer stdin évite les bugs classiques de scanf.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <string.h>\r\n\r\nvoid saisie(char *ad)//je ne recommande pas\r\n{\r\n    int i = 0;\r\n    char c;\r\n\r\n   c=getchar();\r\n   // fseek(stdin,0,SEEK_END);// vide le buffer\r\n   do {\r\n       if (c != 10)\r\n       {\r\n        ad[i]=c;\r\n        i++;\r\n       }\r\n    } while((c=getchar())!= '\\n' ) ;//end of file\r\n    ad[i]='\\0';\r\n}\r\n\r\nvoid saisie2(char *ad)\r\n{\r\n\r\n    int i = 0;\r\n    char c;\r\n\r\n    fseek(stdin,0,SEEK_END);// vider le buffer stdin\r\n    while((c=getchar())!= '\\n' && c!=EOF) //end of file\r\n    {\r\n        ad[i]=c;\r\n        i++;\r\n    }\r\n\r\n    ad[i]='\\0';\r\n\r\n}\r\n\r\nint saisie3(char *ad, int longueur)\r\n{\r\n    char *positionEntree;\r\n    fseek(stdin,0,SEEK_END);// vide le buffer stdin\r\n    // On lit le texte saisi au clavier\r\n    if (fgets(ad, longueur, stdin) != NULL)  // Pas d'erreur de saisie ?\r\n    {\r\n        positionEntree = strchr(ad, '\\n'); // On recherche l'\"Entrée\"\r\n        if (positionEntree != NULL) // Si on a trouvé le retour à la ligne\r\n        {\r\n            *positionEntree = '\\0'; // On remplace ce caractère par \\0\r\n        }\r\n        return 1; // On renvoie 1 si la fonction s'est déroulée sans erreur\r\n    }\r\n    else\r\n    {\r\n        return 0; // On renvoie 0 s'il y a eu une erreur\r\n    }\r\n}\r\nint saisienumint()\r\n{\r\n    char nombre[10]=\"\\0\";\r\n    int i = 0;\r\n    char c;\r\n    int x;\r\n    rewind(stdin);\r\n    printf(\"Votre choix : \");\r\n\r\n    while((c=getchar())!= '\\n' && c!=EOF) //end of file\r\n    {\r\n        //if( c == 46 || (c >= 48 && c <= 57)) pour es flottants\r\n        if( c >= 48 && c <= 57)\r\n        {\r\n            nombre[i]=c;\r\n            i++;\r\n        }\r\n    }\r\n\r\n    nombre[i]='\\0';\r\n\r\n    //printf(\"Valeur entiere %i \\n\", (int) atoll(s));\r\n    //     printf(\"Valeur flottante : %4.2f\\n\" ,atof(s));\r\n    //    printf(\"Valeur flottante : %4.8f\\n\" ,strtof(s, NULL));\r\n\r\n    x= (int)atoll(nombre);\r\n    return(x);\r\n\r\n  }\r\n\r\nfloat saisienumfloat()\r\n{\r\n    char nombre[10]=\"\\0\";\r\n    int i = 0;\r\n    char c;\r\n    float x;\r\n    rewind(stdin);\r\n    printf(\"Votre choix : \");\r\n\r\n    while((c=getchar())!= '\\n' && c!=EOF) //end of file\r\n    {\r\n        if( c == 46 || (c >= 48 && c <= 57))\r\n\r\n        {\r\n            nombre[i]=c;\r\n            i++;\r\n        }\r\n    }\r\n\r\n    nombre[i]='\\0';\r\n\r\n    //printf(\"Valeur entiere %i \\n\", (int) atoll(s));\r\n    //     printf(\"Valeur flottante : %4.2f\\n\" ,atof(s));\r\n    //    printf(\"Valeur flottante : %4.8f\\n\" ,strtof(s, NULL));\r\n\r\n    x= (int)atof(nombre);\r\n    return(x);\r\n\r\n  }\r\n",
          "lines": 117
        },
        {
          "file": "saisie.h",
          "ext": "h",
          "title": "En-tête : prototypes de saisie",
          "desc": "Déclare les prototypes des fonctions de saisie.",
          "tip": "Ici l'en-tête fait #include \"saisie.c\", ce qui est inhabituel : normalement un .h ne contient que des prototypes, pas le code du .c.",
          "code": "#ifndef SAISIE_H_INCLUDED\r\n#define SAISIE_H_INCLUDED\r\n#include \"saisie.c\"\r\n\r\nvoid saisie(char *ad);\r\nvoid saisie2(char *ad);\r\nint saisie3(char *ad, int longueur);\r\nint saisienumint();\r\nfloat saisienumfloat();\r\n\r\n#endif // SAISIE_H_INCLUDED\r\n",
          "lines": 12
        },
        {
          "file": "tableau3.h",
          "ext": "h",
          "title": "En-tête : prototypes du tableau",
          "desc": "Fichier d'en-tête (.h) qui déclare les prototypes des fonctions du tableau. Chaque .c l'inclut pour connaître ces fonctions.",
          "tip": "Le garde #ifndef / #define / #endif évite que l'en-tête soit inclus deux fois.",
          "code": "#ifndef TABLEAU3_H_INCLUDED\r\n#define TABLEAU3_H_INCLUDED\r\n\r\nvoid init(int element[], int *dernier);\r\nvoid trier(int element[] , int dernier);\r\nvoid lister(int element[] , int dernier);\r\nvoid swapper(int x , int y , int element[]);\r\nvoid afficheelem(int element[] , int dernier);\r\nvoid inserer(int valeur, int element[],int *dernier);\r\nvoid supprimer(int indice,int element[],int *dernier);\r\nint cherche(int valeur, int element[], int dernier);\r\nint  recherchedico(int tableau[], int valeur,int dernier);\r\n#endif // TABLEAU3_H_INCLUDED\r\n",
          "lines": 14
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-11-30_fonctions-et-procedures",
      "title": "Fonctions et procédures",
      "badge": "30 novembre 2026",
      "short": "30 novembre",
      "files": [
        {
          "file": "factorielle-avec-prototypes.c",
          "ext": "c",
          "title": "Mêmes fonctions, avec prototypes",
          "desc": "Version identique à la précédente, mais avec les prototypes déclarés en haut et les définitions placées après le main — la bonne pratique.",
          "tip": "Déclarer les prototypes avant main permet de définir les fonctions dans n'importe quel ordre.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\n/*  prototypes des fonction et procédures */\r\nint factorielle(int n);\r\nvoid sommesuite();\r\nvoid sommepair(int nbre);\r\nvoid sommeimpair(int nbre);\r\n\r\n/***********************************************************/\r\nint main()\r\n{\r\nint choix = 0;\r\n    int nbre, nbre2 ,resultat;\r\n\r\n    while(choix != 6)\r\n    {\r\n        printf(\"Factorielle avec une fonction : taper 1 \\n\");\r\n        printf(\"Procèdure simple pour somme suite: taper 2 \\n\");\r\n        printf(\"Procèdure sans Passage de parametre pour somme suite pair : taper 3 \\n\");\r\n        printf(\"Procèdure Passage de parametre pour somme suite impair : taper 4 \\n\");\r\n        printf(\"Fonction pour le calcul de proba : taper 5 \\n\");\r\n        printf(\"Pour quitter : taper 6 \\n\");\r\n        printf(\"Entrer votre choix : \");\r\n        scanf(\"%d\", &choix);\r\n        switch(choix)\r\n        {\r\n        case 1 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                resultat = factorielle(nbre);// c'est une fonction\r\n                printf(\"Le resultat de %d factorielle est : %d\\n\\n\", nbre, resultat);\r\n            break;\r\n        case 2 :\r\n                sommesuite();\r\n            break;\r\n        case 3 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                sommepair(nbre);\r\n            break;\r\n        case 4 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                sommeimpair(nbre);\r\n            break;\r\n        case 5 :\r\n                printf(\"Entrer le nombre d'elements: \");\r\n                scanf(\"%d\", &nbre);\r\n                printf(\"Entrer le nombre d'elements gagnants: \");\r\n                scanf(\"%d\", &nbre2);\r\n                resultat = factorielle(nbre)/(factorielle(nbre-nbre2)*factorielle(nbre2));\r\n                printf(\"La proba de gagner est de 1/%d\\n\\n\",resultat);\r\n            break;\r\n\r\n        case 6 :\r\n              printf(\"Merci de votre viste...\");\r\n            break;\r\n        }\r\n    }\r\n    return 0;\r\n}\r\n/*********************************************************/\r\nint factorielle(int n)\r\n{\r\n  int res = 1;\r\n    for(int i = 1; i<= n; i++)\r\n    {\r\n        res =res * i;\r\n    }\r\n  return res;\r\n}\r\nvoid sommesuite()\r\n{\r\n    int nbre , resultat=0;\r\n\r\n        printf(\"Entrer le nombre : \");\r\n        scanf(\"%d\", &nbre);\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\nvoid sommepair(int nbre)\r\n{\r\n    int  resultat=0;\r\n\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            if(i % 2 == 0)\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite pair de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\nvoid sommeimpair(int nbre)\r\n{\r\n    int  resultat=0;\r\n\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            if(i % 2 != 0)\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite impair de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\n",
          "lines": 110
        },
        {
          "file": "factorielle-et-procedures.c",
          "ext": "c",
          "title": "Factorielle, sommes et proba (fonctions)",
          "desc": "Menu illustrant fonctions et procédures : factorielle, somme d'une suite, somme des pairs/impairs, et calcul d'une probabilité (combinaison).",
          "tip": "Une fonction renvoie une valeur (factorielle) ; une procédure (void) agit sans rien renvoyer.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint factorielle(int n)\r\n{\r\n  int res = 1;\r\n    for(int i = 1; i<= n; i++)\r\n    {\r\n        res =res * i;\r\n    }\r\n  return res;\r\n}\r\nvoid sommesuite()\r\n{\r\n    int nbre , resultat=0;\r\n\r\n        printf(\"Entrer le nombre : \");\r\n        scanf(\"%d\", &nbre);\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\nvoid sommepair(int nbre)\r\n{\r\n    int  resultat=0;\r\n\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            if(i % 2 == 0)\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite pair de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\nvoid sommeimpair(int nbre)\r\n{\r\n    int  resultat=0;\r\n\r\n        for(int i = 0; i<= nbre; i++)\r\n        {\r\n            if(i % 2 != 0)\r\n            resultat =resultat + i;\r\n        }\r\n\r\n        printf(\"Le resultat de somme suite impair de %d  est : %d\\n\\n\", nbre, resultat);\r\n}\r\nint main()\r\n{\r\nint choix = 0;\r\n    int nbre, nbre2 ,resultat;\r\n\r\n    while(choix != 6)\r\n    {\r\n        printf(\"Factorielle avec une fonction : taper 1 \\n\");\r\n        printf(\"Procèdure simple pour somme suite: taper 2 \\n\");\r\n        printf(\"Procèdure sans Passage de parametre pour somme suite pair : taper 3 \\n\");\r\n        printf(\"Procèdure Passage de parametre pour somme suite impair : taper 4 \\n\");\r\n        printf(\"Fonction pour le calcul de proba : taper 5 \\n\");\r\n        printf(\"Pour quitter : taper 6 \\n\");\r\n        printf(\"Entrer votre choix : \");\r\n        scanf(\"%d\", &choix);\r\n        switch(choix)\r\n        {\r\n        case 1 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                resultat = factorielle(nbre);// c'est une fonction\r\n                printf(\"Le resultat de %d factorielle est : %d\\n\\n\", nbre, resultat);\r\n            break;\r\n        case 2 :\r\n                sommesuite();\r\n            break;\r\n        case 3 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                sommepair(nbre);\r\n            break;\r\n        case 4 :\r\n                printf(\"Entrer le nombre : \");\r\n                scanf(\"%d\", &nbre);\r\n                sommeimpair(nbre);\r\n            break;\r\n        case 5 :\r\n                printf(\"Entrer le nombre d'elements: \");\r\n                scanf(\"%d\", &nbre);\r\n                printf(\"Entrer le nombre d'elements gagnants: \");\r\n                scanf(\"%d\", &nbre2);\r\n                resultat = factorielle(nbre)/(factorielle(nbre-nbre2)*factorielle(nbre2));\r\n                printf(\"La proba de gagner est de 1/%d\\n\\n\",resultat);\r\n            break;\r\n\r\n        case 6 :\r\n              printf(\"Merci de votre viste...\");\r\n            break;\r\n        }\r\n    }\r\n    return 0;\r\n}\r\n",
          "lines": 102
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-11-17_tva-et-conversion",
      "title": "TVA et conversion",
      "badge": "17 novembre 2026",
      "short": "17 novembre",
      "files": [
        {
          "file": "calcul-tva-multichoix.c",
          "ext": "c",
          "title": "Calcul de TVA (menu)",
          "desc": "Calcule un prix TTC selon un taux de TVA choisi dans un menu (5,5 % / 20 % / 33 %), avec gestion des erreurs de saisie.",
          "tip": "Un switch sur une variable « erreur » sépare proprement le calcul, l'erreur et la sortie.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    float pht, prixunitaire, qte, pttc, tauxtva;\r\n    int choix, erreur;\r\n    choix = 0;\r\n    while(choix != 4)\r\n    {\r\n        erreur = 0;\r\n        printf(\"Entrer le prix ht unitaire : \");\r\n        scanf(\"%f\", &prixunitaire);\r\n        printf(\"Entrer la quantite : \");\r\n        scanf(\"%f\", &qte);\r\n        pht = prixunitaire * qte;\r\n        printf(\"Pour une tva a 5,5%% : taper 1\\n \");\r\n        printf(\"Pour une tva a 20%%  : taper 2\\n \");\r\n        printf(\"Pour une tva a 33%%  : taper 3\\n \");\r\n        printf(\"Pour quitter :         taper 4\\n\");\r\n        printf(\"Votre choix : \");\r\n        scanf(\"%d\",&choix);\r\n        switch(choix)\r\n         {\r\n            case 1 :\r\n                tauxtva = 0.055;\r\n                break;\r\n            case 2 :\r\n                tauxtva = 0.20;\r\n                break;\r\n            case 3 :\r\n                tauxtva = 0.33;\r\n                break;\r\n            case 4 :\r\n                erreur = 2;\r\n\r\n                break;\r\n\r\n            default :\r\n                erreur = 1;\r\n                break;\r\n         }\r\n\r\n         switch(erreur)\r\n         {\r\n            case 0 :\r\n                    pttc = pht * (1 + tauxtva);\r\n                    printf(\"le prix ttc est egal a : %6.2f euros\\n\", pttc);\r\n                break;\r\n            case 1 :\r\n                    printf(\"erreur de saisie...\\n\");\r\n                break;\r\n            case 2 :\r\n                    printf(\"Merci de votre visite...\\n\");\r\n                break;\r\n         }\r\n\r\n    }\r\n\r\n\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 65
        },
        {
          "file": "conversion-base-vers-decimal.c",
          "ext": "c",
          "title": "Conversion base → décimal",
          "desc": "Convertit une valeur d'une base quelconque vers le décimal, avec re-saisie automatique si un chiffre dépasse la base.",
          "tip": "strlen(valeur) ne doit être calculé qu'après la saisie : garde bien le calcul qui suit le scanf.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <string.h>\r\n#include <math.h>\r\nint main()\r\n{\r\n    int base, longueur, resaisir, decimal= 0,exposant=0;\r\n    char valeur[32];\r\n    printf(\"Entrer la base :\");\r\n    scanf(\"%d\", &base);\r\n    longueur = strlen(valeur)-1;\r\n\r\n    do{\r\n        resaisir = 0;\r\n            printf(\"Entrer la valeur a convertir :\");\r\n            scanf(\"%s\", valeur);\r\n            longueur = strlen(valeur)-1;\r\n            while(longueur>=0)\r\n            {\r\n                if((valeur[longueur]-48)>= base)\r\n                    resaisir = 1;\r\n              longueur--;\r\n            }\r\n    }while(resaisir == 1);\r\n    longueur = strlen(valeur)-1;\r\n\r\n      while(longueur>=0)\r\n            {\r\n            decimal =decimal + (valeur[longueur]-48)*pow(base,exposant);\r\n            exposant++;\r\n            longueur--;\r\n            }\r\n      printf(\"La valeur decimal est : %d\\n\",decimal);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 38
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-11-16_binaire-et-bases",
      "title": "Binaire et bases",
      "badge": "16 novembre 2026",
      "short": "16 novembre",
      "files": [
        {
          "file": "addition-binaire.c",
          "ext": "c",
          "title": "Addition binaire",
          "desc": "Additionne deux nombres binaires bit à bit, de droite à gauche, en gérant la retenue.",
          "tip": "La retenue vaut 1 quand la somme d'une colonne atteint 2 ou 3 ; le code suppose les deux nombres de même longueur.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <string.h>\r\n#include <math.h>\r\nint main()\r\n{\r\n    char binaire1[32],binaire2[32],binaire3[32];\r\n    int longueur, tempo, retenu = 0;\r\n\r\n        printf(\"Entrer le nombre binaire 1 : \");\r\n        scanf(\"%s\", binaire1);\r\n        printf(\"Entrer le nombre binaire 2 : \");\r\n        scanf(\"%s\", binaire2);\r\n\r\n        longueur = strlen(binaire1)-1;\r\n        binaire3[strlen(binaire1)]= '\\0';\r\n\r\n        while(longueur >=0)\r\n        {\r\n            tempo = (binaire1[longueur]-48)+(binaire2[longueur]-48)+retenu;\r\n            retenu = 0;\r\n            if(tempo == 2)\r\n            {\r\n                tempo = 0;\r\n                retenu = 1;\r\n            }\r\n            if(tempo == 3)\r\n            {\r\n                tempo = 1;\r\n                retenu = 1;\r\n            }\r\n            binaire3[longueur]= tempo + 48;\r\n            longueur--;\r\n        }\r\n    printf(\"Binaire 2 : %s\", binaire3);\r\n    return 0;\r\n}\r\n",
          "lines": 38
        },
        {
          "file": "baseN-vers-decimal.c",
          "ext": "c",
          "title": "Base N → décimal",
          "desc": "Généralise la conversion précédente à n'importe quelle base saisie par l'utilisateur.",
          "tip": "Fonctionne pour les bases ≤ 10 ; au-delà il faudrait gérer les chiffres-lettres A, B, C…",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <string.h>\r\n#include <math.h>\r\nint main()\r\n{\r\n    char nbre[32];\r\n    int longueur, base, decimal = 0,puiss, ok ;\r\n\r\n    do\r\n    {\r\n        ok = 0;\r\n        printf(\"Entrer le nombre dans la base origine : \");\r\n        scanf(\"%s\", nbre);\r\n        printf(\"Entrer la base : \");\r\n        scanf(\"%d\", &base);\r\n        longueur = strlen(nbre)-1;\r\n\r\n        while(longueur >=0)\r\n        {\r\n\r\n        //(binaire[longueur]-48) -> '1'-48 -> 1\r\n          if((nbre[longueur]-48) > base-1 )\r\n          {\r\n              ok = 1;\r\n\r\n          }\r\n         longueur--;\r\n        }\r\n    }while (ok == 1) ;\r\n\r\n\r\n    printf(\"Nombre binaire saisi : %s \\n\", nbre);\r\n    longueur = strlen(nbre);\r\n    printf(\"Longueur de la chaine : %d \\n\", longueur);\r\n    longueur= longueur -1;\r\n    puiss = 0;\r\n    while(longueur >= 0 ) // condition\r\n    {\r\n        decimal = decimal + (nbre[longueur]-48)*pow(base, puiss);\r\n        puiss++;\r\n        longueur--; //reinitialisation\r\n    } // retour\r\n    printf(\"Decimal : %d \\n\", decimal);\r\n\r\n    return 0;\r\n}\r\n",
          "lines": 48
        },
        {
          "file": "binaire-vers-decimal.c",
          "ext": "c",
          "title": "Binaire → décimal",
          "desc": "Convertit une chaîne binaire en nombre décimal (somme des bits × 2^position), avec vérification que la saisie ne contient que des 0 et des 1.",
          "tip": "binaire[i] - 48 convertit le caractère '1' en entier 1 (48 est le code ASCII de '0').",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <string.h>\r\n#include <math.h>\r\nint main()\r\n{\r\n    char binaire[32];\r\n    int longueur, base = 2, decimal = 0,puiss, ok  ;\r\n\r\n\r\n    do\r\n    {\r\n        ok = 0;\r\n        printf(\"Entrer le nombre binaire : \");\r\n        scanf(\"%s\", binaire);\r\n        longueur = strlen(binaire)-1;\r\n        while(longueur >=0)\r\n        {\r\n        //(binaire[longueur]-48) -> '1'-48 -> 1\r\n          if((binaire[longueur]-48) > 1 )\r\n          {\r\n              ok = 1;\r\n          }\r\n         longueur--;\r\n        }\r\n    }while (ok == 1) ;\r\n\r\n\r\n    printf(\"Nombre binaire saisi : %s \\n\", binaire);\r\n    longueur = strlen(binaire);\r\n    printf(\"Longueur de la chaine : %d \\n\", longueur);\r\n    longueur= longueur -1;\r\n    puiss = 0;\r\n    while(longueur >= 0 ) // condition\r\n    {\r\n        decimal = decimal + (binaire[longueur]-48)*pow(base, puiss);\r\n        puiss++;\r\n        longueur--; //reinitialisation\r\n    } // retour\r\n    printf(\"Decimal : %d \\n\", decimal);\r\n\r\n    return 0;\r\n}\r\n",
          "lines": 44
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-11-12_boucles-et-jeux",
      "title": "Boucles et jeux",
      "badge": "12 novembre 2026",
      "short": "12 novembre",
      "files": [
        {
          "file": "juste-prix.c",
          "ext": "c",
          "title": "Jeu du juste prix",
          "desc": "Devine un nombre tiré au hasard entre 1 et 1000 : le programme indique « trop grand » / « trop petit » et compte le nombre de coups.",
          "tip": "Appelle srand(time(NULL)) une seule fois au début pour un tirage différent à chaque lancement.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <time.h>\r\nint main()\r\n{\r\n    int justeprix, nbrecoup = 1, propo;\r\n    /* initialize random */\r\n    srand (time(NULL));\r\n    /* nombre aleatoie de 1 à 10 */\r\n    justeprix = rand() % 1000 + 1;\r\n\r\n    printf(\"Entrer une proposition : \");\r\n    scanf(\"%d\",&propo);// initialisation\r\n\r\n    while (justeprix != propo)\r\n    {\r\n\r\n        if( propo > justeprix )\r\n        {\r\n            printf(\"trop grand...\\n\");\r\n        }\r\n        else\r\n        {\r\n            if( propo < justeprix)\r\n                {\r\n                     printf(\"trop petit...\\n\");\r\n                }\r\n        }\r\n\r\n        nbrecoup++;\r\n\r\n        printf(\"Entrer une proposition : \");\r\n        scanf(\"%d\",&propo);// initialisation\r\n    }\r\n    printf(\"Bravo... Vous avez gagne en  %d ...\\n\", nbrecoup);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 40
        },
        {
          "file": "min-max-occurrences.c",
          "ext": "c",
          "title": "Min, max et occurrences",
          "desc": "Saisit des nombres (0–20) et détermine le plus grand, le plus petit, et combien de fois chacun apparaît.",
          "tip": "Initialise maxi au plus bas et mini au plus haut possible pour que la première valeur les remplace.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    int maxi=0, mini= 20, nbremini=0, nbremaxi=0, nbre;\r\n\r\n    do{\r\n        printf(\"Entrer un nombre : \");\r\n        scanf(\"%d\",&nbre);// initialisation\r\n    }while(nbre > 20);\r\n\r\n    while(nbre >=0) //évaluation de la condition\r\n    {\r\n        if(nbre > maxi)\r\n        {\r\n            maxi = nbre;\r\n            nbremaxi = 1;\r\n        }\r\n        else\r\n        {\r\n            if(nbre == maxi)\r\n                {\r\n                    nbremaxi++;\r\n                }\r\n        }\r\n\r\n        if(nbre < mini)\r\n        {\r\n            mini = nbre;\r\n            nbremini = 1;\r\n        }\r\n        else\r\n        {\r\n            if(nbre == mini)\r\n            {\r\n                nbremini++;\r\n            }\r\n        }\r\n\r\n    do{\r\n        printf(\"Entrer un nombre : \");\r\n        scanf(\"%d\",&nbre);//reinitialisation\r\n    }while(nbre > 20);\r\n    } //retour\r\n    printf(\"Le nbre max est : %d\\n\",maxi);\r\n    printf(\"Nbre apparition de max est : %d\\n\",nbremaxi);\r\n    printf(\"Le nbre min est : %d\\n\",mini);\r\n    printf(\"Nbre apparition de mini est : %d\\n\",nbremini);\r\n\r\n    printf(\"Merci de votre visite...\");\r\n    return 0;\r\n}\r\n",
          "lines": 54
        },
        {
          "file": "table-multiplication.c",
          "ext": "c",
          "title": "Table de multiplication",
          "desc": "Affiche la table d'un nombre (1–15) jusqu'à un rang choisi par l'utilisateur.",
          "tip": "La condition de contrôle while(table < 1 && table > 15) est toujours fausse : utilise || pour vraiment rejeter les saisies hors [1 ; 15].",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    float table, rang;\r\n    do\r\n    {\r\n        printf(\"Entrer la valeur d'une table de 1 a 15 : \");\r\n        scanf(\"%f\",&table);// initialisation\r\n    }while( table < 1   && table > 15);\r\n\r\n    do\r\n    {\r\n        printf(\"Entrer le rang final : \");\r\n        scanf(\"%f\",&rang);// initialisation\r\n    }while( rang < 1 && rang > 15);\r\n\r\n    for(int i = 1 ; i <= rang;i++)\r\n    {\r\n        printf(\"%1.1f * %d = %1.1f\\n\", table, i, table * i);\r\n    }\r\n\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 28
        }
      ]
    },
    {
      "section": "cours",
      "group": "",
      "path": "algos/2026-11-06_bases-du-c",
      "title": "Bases du C",
      "badge": "6 novembre 2026",
      "short": "6 novembre",
      "files": [
        {
          "file": "01-types-et-variables.c",
          "ext": "c",
          "title": "Types et variables",
          "desc": "Découverte des types de base (int, long, float, double, char, chaîne) et de la correspondance caractère ↔ code ASCII. Montre l'affectation, l'incrémentation et l'arithmétique sur un caractère.",
          "tip": "Un char tient sur 1 octet : 'A' + 3 donne 'D', car on manipule en réalité son code ASCII (65 → 68).",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    // commentaires\r\n    // déclarations de variables\r\n    int in1, in2;//entier court 4 octets\r\n    long lo;//entier long 4 octets\r\n    float fl;// réel 4 octets 7dec après la virgule\r\n    double dou;// réel 8 octets 15 dec après la virgule\r\n\r\n    char cara1; // un caractère codé sur un octet\r\n    char cara2;\r\n\r\n    char chaine[30];// tableau de caractère chaine de caractère\r\n    char *chaine2;// pointeur\r\n\r\n    int booleen; //on utilise un int égal à 0 ou 1 pour les booléens\r\n\r\n    // initialisation des variables\r\n    in1 = 65;// initialisation par affectation\r\n    in2 = 66;// ce n'est pas une égalité\r\n    // affectation : ranger une valeur dans une données =\r\n    cara1='A';// les caractères sont délimités par\r\n    cara2='B';// des simples cotes (touche 4)\r\n    // dans un printf on est obligé de formater les sorties\r\n    // %c = type char\r\n    // %d ou %i = type entier\r\n    // \\n force le retour à la ligne CR retour chariot code ascii 13\r\n    printf(\"le caractere cara1 est egal a : %c \\n\", cara1);\r\n    printf(\"le caractere cara2 est egal a : %c \\n\", cara2);\r\n    printf(\"le caractere (ascii) qui correspond a c1 est egal a : %d \\n\", cara1);\r\n    printf(\"le caractere (ascii) qui correspond a c2 est egal a : %d \\n\", cara2);\r\n    printf(\"la tailled de cara2 est egal a : %d  octet(s)\\n\", sizeof(cara2));\r\n\r\n    printf(\"le nombre in1 est egal a : %d \\n\", in1);\r\n    printf(\"le nombre in2 est egal a : %d \\n\", in2);\r\n    printf(\"le caractere  qui correspond a in1 est egal a : %c \\n\", in1);\r\n    printf(\"le caractere qui correspond a in2 est egal a : %c \\n\", in2);\r\n    printf(\"la taille de in2 est egal a : %d  octet(s)\\n\", sizeof(in2));\r\n\r\n    lo = 100;\r\n    printf(\"la taille de lo est egal a : %d  octet(s)\\n\", sizeof(lo));\r\n\r\n    // incrémentation\r\n    in1++; //in1=in1+1\r\n    //décrémentation\r\n    in2--; //in2=in2-1\r\n\r\n    // traitement aritmétique sur un caractère\r\n    cara1 = cara1 + 3;// elle rajoute 3 au registre qui contient 65\r\n    // le registre va contenir 68. Mais 68 c'est code ascii de D\r\n    printf(\"le caractere cara1 est maintenant egal a : %c \\n\", cara1);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 59
        },
        {
          "file": "02-division-et-modulo.c",
          "ext": "c",
          "title": "Division euclidienne et modulo",
          "desc": "Différence entre division entière (32/10 = 3) et division décimale (32.0/10 = 3.2), et récupération du reste avec l'opérateur %.",
          "tip": "Dès qu'un seul opérande est un flottant (ex. 32.0), toute la division devient décimale.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    // déclaration des variables\r\n    int e1,e2,e3;\r\n    float fl1, fl2, fl3;\r\n    int reste;// reste de la division\r\n\r\n    e1= 32/10;// e1 est égal à 3. division euclidiènne. le résultat est affecté dans un entier\r\n    fl1= 32/10;// fl1 est égal 3.2. le résultat est affecté dans un entier\r\n    reste = 32 % 10; // modulo : c'est le reste de la division euclidienne = 2\r\n    e2= 32.0/10; // e2 est égal à 3\r\n    fl2= 32.0/10; // fl2 est égal à 3.2\r\n    e3= 32/10.0; // e3 est égal à 3\r\n    fl3= 32/10.0;// fl3 est égal à 3.2\r\n\r\n   printf(\"La division euclidienne de 32/10 donne: %d\\n\", e1);\r\n   printf(\"La division decimale de 32/10 est : %f\\n\", fl1);\r\n   printf(\"La division euclidienne de 32.0/10 est : %d\\n\", e2);\r\n   printf(\"La division decimale de 32.0/10 est : %f\\n\", fl2);\r\n   printf(\"La division entiere de 32/10.0 est : %d\\n\", e3);\r\n   printf(\"La division decimale de of 32/10.0 est : %5.2f\\n\", fl3);\r\n    printf(\"Le reste est egale a %d \\n\", reste);\r\n    printf(\"La partie entiere est egale a : %d\\n\", e1);\r\n\r\n\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 33
        },
        {
          "file": "03-cast-transtypage.c",
          "ext": "c",
          "title": "Cast / transtypage",
          "desc": "Forcer le type d'une variable : (float)x / y pour obtenir un résultat décimal au lieu d'une division entière.",
          "tip": "7/5 vaut 1 en entier ; écris (float)7 / 5 pour obtenir 1.4.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    // on parle de casting ou de transtypage\r\n    // par réduction on parle de cast\r\n    // c'est forcer le type d'une variable dans un autre type\r\n    // en python : prix = int(input(\"entrer le prix\"))\r\n    // chaine de caractère forcée en int\r\n    // déclaration\r\n    int x, y ;\r\n    float z;\r\n    //initialisation\r\n    x = 7;\r\n    y = 5;\r\n    z = x / y;\r\n    //traitement\r\n   printf(\"Valeur de nos variables x = %d, y = %d\\n\", x, y);\r\n   printf(\"x / y renvoie : %d\\n\",  x / y);\r\n   printf(\"cast de x en flottant : (float)x / y renvoie : %f\\n\",  (float)x / y);\r\n   printf(\"Valeur du flottant z = x/y = %f\\n\", z);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 27
        },
        {
          "file": "04-fonctions-math.c",
          "ext": "c",
          "title": "Fonctions mathématiques (math.h)",
          "desc": "Trigonométrie (sin, cos, tan, acos, asin), puissance, racine carrée, min/max, arrondis (ceil, floor) et constante M_PI.",
          "tip": "Pense à compiler avec -lm pour lier la bibliothèque mathématique.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\n\r\nint main()\r\n{\r\n\r\n    double x, y,z,w;\r\n    double angle, angle2;\r\n\r\n    x = 0.5;\r\n    y = -0.5;\r\n    z =64;\r\n    w = 100;\r\n\r\n\r\n    angle = 45.0;\r\n    angle2 = 90.0;         /* 45 degree */\r\n    angle *= 3.141593 / 180.0;    /* convertir en radians angle = angle * 3.141593 / 180.0*/\r\n    angle2*= M_PI /180.0;//M_PI représente le nombre PI dans math.h\r\n\r\n    // quelques fonctions trigo\r\n    printf(\"Le sinus de 45 degres est : %f.\\n\", sin(angle));\r\n    printf(\"Le cosinus de 45 degres est : %f.\\n\", cos(angle));\r\n    printf(\"Le tangeante de 45 degres est : %f.\\n\", tan(angle));\r\n    printf(\"Le arcosinus de x en degre est : %f.\\n\", acos(x)*180/M_PI);\r\n    printf(\"Le arcsinus de y en degre est : %f.\\n\", asin(y)*180/M_PI);\r\n\r\n   // quelques fonctions arithmetiques\r\n   printf(\"La valeur 64 au cube est : %7.0f\\n\", pow(z ,3));\r\n   printf(\"La racine carre de 64 est : %2.0f\\n\", sqrt(z));\r\n\r\n    // quelques fonctions statistiques\r\n   printf( \"La valeur la plus petite est : %g\\n\", fmin( x, y ) );\r\n   printf( \"La valeur la plus grande est : %g\\n\", fmax( x, y ) );\r\n   printf( \"La valeur absolu de z-w : %g\\n\", abs(z-w));// renvoie toujours un résultat positif\r\n   printf( \"L'arrondi superieur vaut : %g\\n\", ceil( x ) );\r\n   printf( \"L'arrondi inférieur vaut : %g\\n\", floor( x ) );\r\n   printf( \"Valeur de M_PI : %g\\n\", M_PI );\r\n\r\n\r\n   //quelques fonctions mathematiques\r\n    printf( \"exp(1) == %lf\\n\", exp(1) );\r\n    printf( \"log(1) == %g\\n\", log(1) );\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 49
        },
        {
          "file": "05-operateurs-logiques.c",
          "ext": "c",
          "title": "Opérateurs logiques et booléens",
          "desc": "En C il n'existe pas de vrai booléen : une comparaison renvoie 0 (faux) ou 1 (vrai). Usage de <, >, ==, !=, &&, ||, !.",
          "tip": "Un test comme x >= y peut s'afficher directement avec %d : il vaut 0 ou 1.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    int x, y;\r\n    double z;\r\n\r\n    x=7;\r\n    y=25;\r\n    z=25.45;\r\n\r\n    printf(\"x=%d, y=%d, et z= %5.2f\\n\", x,y,z);\r\n\r\n    // en C, les booleens False et True n'existe pas\r\n    //neanmoins, il renvoie 0 pour false et 1 pour true\r\n    // utilisation des operateurs logiques : < > <= >= == !=\r\n    // combinaison d'opérations logiques avec && , || et ! (et, ou , non)\r\n    // un operation loqiue en C renvoie 0 ou 1\r\n\r\n    printf(\" x => y renvoie le booleen : %d\\n\",x >=y);\r\n    printf(\" x == y renvoie le booleen : %d\\n\",x==y);\r\n    printf(\" x < z renvoie le booleen : %d\\n\",x  < z);\r\n    printf(\" x > z renvoie le booleen : %d\\n\",x > z);\r\n    printf(\" x != y - 18 renvoie le booleen : %d\\n\",x != y - 18);\r\n    printf(\" x + y != z renvoie le booleen : %d\\n\",x + y != z);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 31
        },
        {
          "file": "06-caractere-maj-min.c",
          "ext": "c",
          "title": "Caractère : majuscule, minuscule ou autre",
          "desc": "Teste si un caractère saisi est une lettre majuscule (A–Z), minuscule (a–z) ou quelconque, par comparaison de codes ASCII.",
          "tip": "Les intervalles 'A'..'Z' et 'a'..'z' se testent directement car les codes ASCII se suivent.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    char cara;\r\n    int quelconque = 1;\r\n    printf(\"Entrer la valeur de cara : \");\r\n    scanf(\"%c\",&cara);\r\n    if(cara >= 'A' && cara <='Z')\r\n            {\r\n                printf(\"Le caractere est une majuscule\\n\");\r\n                quelconque = 0;\r\n            }\r\n    if(cara >= 'a' && cara <='z')\r\n            {\r\n                printf(\"Le caractere est une minuscule\\n\");\r\n                quelconque = 0;\r\n            }\r\n    if(quelconque == 1)\r\n            {\r\n                printf(\"Le caractere est quelconque\\n\");\r\n            }\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 27
        },
        {
          "file": "07-pair-ou-impair.c",
          "ext": "c",
          "title": "Pair ou impair",
          "desc": "Détermine la parité d'un entier à l'aide du modulo 2.",
          "tip": "a % 2 == 0 → pair. C'est le test de parité le plus courant.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    int a;\r\n    printf(\"Entrer la valeur de a : \");\r\n    scanf(\"%d\",&a);\r\n        if(a % 2 == 1)\r\n            {\r\n                printf(\"La valeur de a est impair \\n\\n\");\r\n            }\r\n        else\r\n            {\r\n                printf(\"La valeur de a est pair \\n\\n\");\r\n            }\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 21
        },
        {
          "file": "08-imc.c",
          "ext": "c",
          "title": "Calcul de l'IMC",
          "desc": "Calcule l'Indice de Masse Corporelle (poids / taille²) et affiche la catégorie correspondante (maigre, normal, surpoids…).",
          "tip": "pow(taille, 2) a besoin de math.h et de l'option -lm à la compilation.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\n\r\nint main()\r\n{\r\n    float poids, taille ,imc;\r\n    printf(\"Saisir le poids en kg: \");\r\n    scanf(\"%f\",&poids);\r\n    printf(\"Saisir la taille en metre : \");\r\n    scanf(\"%f\",&taille);\r\n\r\n    imc = poids/pow(taille,2);\r\n    if(imc < 18.5)\r\n        printf(\"Maigre... Il faut consulter \\n\");\r\n    if(imc >= 18.5 && imc <25)\r\n        printf(\"Normal... bravo\");\r\n    if(imc >= 25 && imc <30)\r\n        printf(\"Surpoids... fais gaffe \\n\");\r\n    if(imc >= 30 && imc < 35)\r\n        printf(\"Obesite modere... Oula Oula \\n\");\r\n    if(imc >= 35 && imc < 40)\r\n        printf(\"Obesite severe...Il faut faire quelque chose... \\n\");\r\n    if(imc >= 40)\r\n        printf(\"Obesite massive...je ne sais plus quoi dire... \\n\");\r\n\r\n    return 0;\r\n}\r\n",
          "lines": 29
        },
        {
          "file": "09-maximum-4-nombres.c",
          "ext": "c",
          "title": "Maximum de 4 nombres",
          "desc": "Trouve le plus grand de quatre valeurs par comparaisons successives (deux max partiels puis le max final).",
          "tip": "Découper en max1 / max2 puis max évite d'empiler trop de conditions imbriquées.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    int a, b ,c ,d , max1,max2,max;\r\n    printf(\"Entrer la valeur de a : \");\r\n    scanf(\"%d\",&a);\r\n    printf(\"Entrer la valeur de b : \");\r\n    scanf(\"%d\",&b);\r\n    printf(\"Entrer la valeur de c : \");\r\n    scanf(\"%d\",&c);\r\n    printf(\"Entrer la valeur de d : \");\r\n    scanf(\"%d\",&d);\r\n    if(a > b)\r\n            {\r\n                max1 = a;\r\n            }\r\n        else\r\n            {\r\n                max1 = b;\r\n            }\r\n    if(c > d)\r\n            {\r\n                max2 = c;\r\n            }\r\n        else\r\n            {\r\n                max2 = d;\r\n            }\r\n    if(max1 > max2)\r\n            {\r\n                max = max1;\r\n            }\r\n        else\r\n            {\r\n                max = max2;\r\n            }\r\n    printf(\"la valeur maxi est : %d\\n\",max);\r\n\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 44
        },
        {
          "file": "10-compteur-avec-pas.c",
          "ext": "c",
          "title": "Compteur avec pas",
          "desc": "Affiche les valeurs entre deux bornes avec un pas donné, dans les deux sens (croissant ou décroissant).",
          "tip": "abs(pas) garantit un pas positif ; on choisit ensuite le sens selon l'ordre des bornes.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\nint main()\r\n{\r\n    int borne1, borne2, pas;\r\n    printf(\"Saisir la valeur de la borne 1 : \");\r\n    scanf(\"%d\", &borne1);\r\n    printf(\"Saisir la valeur de la borne 2 : \");\r\n    scanf(\"%d\", &borne2);\r\n    printf(\"Saisir le pas : \");\r\n    scanf(\"%d\", &pas);\r\n    pas = abs(pas); // j'ai rendu positif valeur absolu\r\n    if(borne1 <= borne2) //je teste pour savoir si borne1 <= borne2\r\n        {\r\n            //si borne1 <= borne2\r\n            while(borne1 <= borne2)\r\n            {\r\n                printf(\"valeur : %d\\n\", borne1);\r\n                borne1=borne1 + pas;\r\n            }\r\n        }\r\n    else\r\n        {\r\n            //si borne1 >= borne2\r\n             while(borne1 >= borne2)\r\n            {\r\n                printf(\"valeur : %d\\n\", borne1);\r\n                borne1=borne1 - pas; //j'inverse le pas\r\n            }\r\n        }\r\n    return 0;\r\n}\r\n",
          "lines": 34
        },
        {
          "file": "11-serie-harmonique.c",
          "ext": "c",
          "title": "Série harmonique",
          "desc": "Calcule la somme 1 + 1/2 + 1/3 + … + 1/n avec une boucle for et une saisie contrôlée (n ≥ 1).",
          "tip": "Déclare i en float dans la boucle pour que 1/i reste une division décimale.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n\r\nint main()\r\n{\r\n    float resultat = 1, n ;\r\n\r\n    do\r\n    {\r\n        printf(\"Saisir la valeur du niene element >=1 : \");\r\n        scanf(\"%f\",&n);\r\n    }while( n < 1);\r\n\r\n\r\n    for(float i = 2 ; i <= n; i++)\r\n    {\r\n            resultat = resultat + 1/i;\r\n    }\r\n    printf(\"Valeur de résultat : %f\\n\",resultat);\r\n    return 0;\r\n}\r\n",
          "lines": 22
        },
        {
          "file": "12-equation-second-degre.c",
          "ext": "c",
          "title": "Équation du second degré",
          "desc": "Résout ax² + bx + c = 0 : calcul du discriminant delta, puis des racines x1 et x2, ou message si pas de solution réelle.",
          "tip": "Si delta < 0, aucune racine réelle — teste-le avant d'appeler sqrt.",
          "code": "#include <stdio.h>\r\n#include <stdlib.h>\r\n#include <math.h>\r\n\r\nint main()\r\n{\r\n    float  a , b, c, delta, x1, x2 ;\r\n\r\n    printf(\"Entrer a :\");\r\n    scanf(\"%f\", &a);\r\n    printf(\"Entrer b :\");\r\n    scanf(\"%f\", &b);\r\n    printf(\"Entrer c :\");\r\n    scanf(\"%f\", &c);\r\n\r\n    delta = pow(b,2) -(4*a*c);\r\n\r\n    if (delta < 0)\r\n        {\r\n            printf(\"Pas de solutions\\n\");\r\n        }\r\n    else\r\n        {\r\n            x1 = (-b-sqrt(delta))/(2*a);\r\n            x2 = (-b+sqrt(delta))/(2*a);\r\n            printf(\"x1 : %f \\n\",x1);\r\n            printf(\"x2 : %f \\n\",x2);\r\n        }\r\n    printf(\"Hello world!\\n\");\r\n    return 0;\r\n}\r\n",
          "lines": 32
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 1 · Entrées sorties",
      "path": "exercices/feuille-01_entrees-sorties/10_chercheur-d-or",
      "title": "10 chercheur-d-or",
      "badge": "Exercice 10",
      "short": "exo 10",
      "files": [
        {
          "file": "chercheur-d-or.c",
          "ext": "c",
          "title": "Exercice 10 : chercheur d'or",
          "desc": "Calcule le gain de la journee a partir du poids d'or recolte et du cours de l'or.",
          "tip": "%0.2f affiche le resultat avec 2 chiffres apres la virgule, pratique pour de l'argent.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    float poids, cours, gains;\n\n    printf(\"Entrez le poids d'or recolte : \");\n    scanf(\"%f\", &poids);\n\n    printf(\"Entrez le cours de l'or : \");\n    scanf(\"%f\", &cours);\n\n    gains = poids * cours;\n\n    printf(\"Les gains de la journee sont : %0.2f\\n\", gains);\n\n    return 0;\n}\n",
          "lines": 20
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 1 · Entrées sorties",
      "path": "exercices/feuille-01_entrees-sorties/11_bassin",
      "title": "11 bassin",
      "badge": "Exercice 11",
      "short": "exo 11",
      "files": [
        {
          "file": "bassin.c",
          "ext": "c",
          "title": "Exercice 11 : bassin",
          "desc": "Temps de remplissage d'un bassin demi-spherique (en heures, minutes, secondes) selon son diametre, le debit de remplissage et le debit de fuite.",
          "tip": "Pour decouper des secondes en h/m/s, on passe en entier puis on utilise / et % (division et reste).",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    float diam, deb, debfui;\n    float rayon, vol_m3, vol_litres;\n    float debit_net, temps_total;\n\n    int t_sec;\n    int heures, minutes, secondes, reste;\n\n    printf(\"Entrer le diametre du bassin en metres : \");\n    scanf(\"%f\", &diam);\n\n    printf(\"Entrer le debit de remplissage en L/s : \");\n    scanf(\"%f\", &deb);\n\n    printf(\"Entrer le debit de fuite en L/s : \");\n    scanf(\"%f\", &debfui);\n\n    rayon = diam / 2.0f;\n    // (4/3 * PI * R^3) divisé par 2 pour une demi-sphère pour le calcul\n    vol_m3 = ((4.0f / 3.0f) * 3.14159f * rayon * rayon * rayon) / 2.0f;\n    vol_litres = vol_m3 * 1000.0f;\n\n    // calcul du temps\n    debit_net = deb - debfui;\n    if (debit_net <= 0) {\n        printf(\"Le bassin ne se remplira jamais : la fuite est trop forte\\n\");\n        return 1;\n    }\n    temps_total = vol_litres / debit_net;\n\n    // on decoupe en h / m / s (conversion en entier requise pour le modulo %)\n    t_sec = (int)temps_total;\n    heures = t_sec / 3600;\n    reste = t_sec % 3600;\n    minutes = reste / 60;\n    secondes = reste % 60;\n\n    // On affiche le résultat du temps pour remplir le bassin en heure et en minutes et en secondes\n    printf(\"Temps pour remplir le bassin avec de l'eau : %dh %dm %ds\\n\", heures, minutes, secondes);\n\n    return 0;\n}\n",
          "lines": 47
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 1 · Entrées sorties",
      "path": "exercices/feuille-01_entrees-sorties/18_mecanique",
      "title": "18 mecanique",
      "badge": "Exercice 18",
      "short": "exo 18",
      "files": [
        {
          "file": "mecanique.c",
          "ext": "c",
          "title": "Exercice 18 : mecanique (piece metallique)",
          "desc": "Poids d'une piece metallique : rectangle avec un coin coupe en biais (angle alpha) et deux trous, selon l'epaisseur et la densite.",
          "tip": "tan() travaille en radians : on convertit l'angle avec angle * 3.14159 / 180.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#define _USE_MATH_DEFINES\n#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n\nint main() {\n    float longueur, largeur, a, d1, d2, ep, d;\n    float surf, vol, poi;\n\n    printf(\"Longueur : \");\n    scanf(\"%f\", &longueur);\n    printf(\"Largeur : \");\n    scanf(\"%f\", &largeur);\n    printf(\"Angle : \");\n    scanf(\"%f\", &a);\n    printf(\"Diametre trou 1 : \");\n    scanf(\"%f\", &d1);\n    printf(\"Diametre trou 2 : \");\n    scanf(\"%f\", &d2);\n    printf(\"Epaisseur : \");\n    scanf(\"%f\", &ep);\n    printf(\"Densite : \");\n    scanf(\"%f\", &d);\n\n    surf = (longueur * largeur) - ((largeur / tan(a * 3.14159 / 180.0) * largeur) / 2);\n    surf = surf - (3.14159 * (d1 / 2) * (d1 / 2)) - (3.14159 * (d2 / 2) * (d2 / 2));\n\n    vol = surf * ep;\n    poi = vol * d;\n\n    printf(\"Poids de la piece = %f\\n\", poi);\n\n    return 0;\n}\n",
          "lines": 36
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 2 · Conditionnelles",
      "path": "exercices/feuille-02_conditionnelles/21_absolu",
      "title": "21 absolu",
      "badge": "Exercice 21",
      "short": "exo 21",
      "files": [
        {
          "file": "absolu.c",
          "ext": "c",
          "title": "Exercice 21 : valeur absolue",
          "desc": "Difference de deux nombres A et B, toujours positive, sans utiliser abs() de math.h.",
          "tip": "Attention au point-virgule apres un if : if (b > a); termine le if et le bloc suivant s'execute toujours.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main()\n{\n\tint a, b, c, tempo;\n\tprintf(\"Entrer la valeur de a :\");\n\tscanf(\"%d\", &a);\n\tprintf(\"Entrer la valeur de b :\");\n\tscanf(\"%d\", &b);\n\n\t//Premiere solution : avec un si / sinon\n\tif (a > b)\n\t{\n\t\tc = a - b;\n\t}\n\telse\n\t{\n\t\tc = b - a;\n\t}\n\tprintf(\"c dans la premiere solution : %d\\n\", c);\n\t//Deuxieme solution : on echange a et b (swap) si besoin\n\n\tif (b > a)\n\t{\n\t\ttempo = a;\n\t\ta = b;\n\t\tb = tempo;\n\t}\n\tc = a - b;\n\tprintf(\"c dans la deuxieme solution : %d\\n\", c);\n\n\treturn 0;\n}\n",
          "lines": 36
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 2 · Conditionnelles",
      "path": "exercices/feuille-02_conditionnelles/23_maximum",
      "title": "23 maximum",
      "badge": "Exercice 23",
      "short": "exo 23",
      "files": [
        {
          "file": "maximum.c",
          "ext": "c",
          "title": "Exercice 23 : maximum de 4 nombres",
          "desc": "Affiche le plus grand de quatre nombres saisis au clavier.",
          "tip": "On part du premier nombre comme maximum provisoire, puis on le compare aux autres un par un.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    float a, b, c, d;\n    float max;\n\n    printf(\"Entrer nombre 1 : \");\n    scanf(\"%f\", &a);\n    printf(\"Entrer nombre 2 : \");\n    scanf(\"%f\", &b);\n    printf(\"Entrer nombre 3 : \");\n    scanf(\"%f\", &c);\n    printf(\"Entrer nombre 4 : \");\n    scanf(\"%f\", &d);\n\n    max = a;\n\n    if (b > max) {\n        max = b;\n    }\n    if (c > max) {\n        max = c;\n    }\n    if (d > max) {\n        max = d;\n    }\n\n    printf(\"Le maximum sera : %f\\n\", max);\n\n    return 0;\n}\n",
          "lines": 34
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 3 · Conditionnelles imbriquées",
      "path": "exercices/feuille-03_conditionnelles-imbriquees/31_caractere",
      "title": "31 caractere",
      "badge": "Exercice 31",
      "short": "exo 31",
      "files": [
        {
          "file": "caractere.c",
          "ext": "c",
          "title": "Exercice 31 : caractere",
          "desc": "Indique si le caractere saisi est une majuscule, une minuscule ou ni l'un ni l'autre.",
          "tip": "Les lettres se suivent dans la table ASCII : on peut tester cara >= 'A' && cara <= 'Z'.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main()\n{\n\tchar cara;\n\tint quelconque = 1;\n\tprintf(\"Entrer la valeur de cara : \");\n\tscanf(\"%c\", &cara);\n\n\tif (cara >= 'A' && cara <= 'Z')\n\t{\n\t\tprintf(\"La lettre est une majuscule\\n\");\n\t\tquelconque = 0;\n\t}\n\tif (cara >= 'a' && cara <= 'z')\n\t{\n\t\tprintf(\"La lettre est une minuscule\\n\");\n\t\tquelconque = 0;\n\t}\n\tif (quelconque == 1)\n\t{\n\t\tprintf(\"Le caractere est quelconque\\n\");\n\t}\n\treturn 0;\n}\n",
          "lines": 28
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 3 · Conditionnelles imbriquées",
      "path": "exercices/feuille-03_conditionnelles-imbriquees/36_imc",
      "title": "36 imc",
      "badge": "Exercice 36",
      "short": "exo 36",
      "files": [
        {
          "file": "imc.c",
          "ext": "c",
          "title": "Exercice 36 : IMC",
          "desc": "Calcule l'IMC (poids / taille au carre) et donne le diagnostic : maigreur, normal, surpoids, obesite moderee, severe ou massive.",
          "tip": "Version sans si imbriques : chaque intervalle est teste avec && (ex. imc >= 25 && imc < 30).",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#define _USE_MATH_DEFINES\n#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n\nint main()\n{\n    float poids, taille, imc;\n    printf(\"Saisir le poids en kg: \");\n    scanf(\"%f\", &poids);\n    printf(\"Saisir la taille en metre : \");\n    scanf(\"%f\", &taille);\n\n    imc = poids / pow(taille, 2);\n    printf(\"Votre IMC est de %.1f\\n\", imc);\n\n    if (imc < 18.5)\n        printf(\"Maigre... Il faut consulter \\n\");\n    if (imc >= 18.5 && imc < 25)\n        printf(\"Normal... bravo \\n\");\n    if (imc >= 25 && imc < 30)\n        printf(\"Surpoids... fais gaffe \\n\");\n    if (imc >= 30 && imc < 35)\n        printf(\"Obesite modere... Oula Oula \\n\");\n    if (imc >= 35 && imc < 40)\n        printf(\"Obesite severe...Il faut faire quelque chose... \\n\");\n    if (imc >= 40)\n        printf(\"Obesite massive...je ne sais plus quoi dire... \\n\");\n\n    return 0;\n}\n",
          "lines": 33
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/40_compteurwhile",
      "title": "40 compteurwhile",
      "badge": "Exercice 40",
      "short": "exo 40",
      "files": [
        {
          "file": "compteurwhile.c",
          "ext": "c",
          "title": "Exercice 40 : compteur while",
          "desc": "Affiche les nombres de 1 a 10 avec une boucle while.",
          "tip": "Une boucle while a besoin de 3 choses : initialisation, condition, incrementation.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n\n\tint opt = 1;\n\twhile (opt <= 10) {\n\t\tprintf(\"%d\\n\", opt);\n\t\topt++; // opt = opt+1;\n\t}\n\n\treturn 0;\n}\n",
          "lines": 15
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/43_saisiecontroleewhile",
      "title": "43 saisiecontroleewhile",
      "badge": "Exercice 43",
      "short": "exo 43",
      "files": [
        {
          "file": "saisie-controlee-while.c",
          "ext": "c",
          "title": "Exercice 43 : saisie controlee (while)",
          "desc": "Redemande un nombre tant qu'il n'est pas compris entre 1 et 10, avec un while.",
          "tip": "Avec un while, il faut faire une premiere saisie avant la boucle.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n\n\tint nombre;\n\n\tprintf(\"Entrez un nombre entre 1 et 10 : \");\n\tscanf(\"%d\", &nombre);\n\n\twhile (nombre < 1 || nombre > 10) {\n\t\tprintf(\"Entrez un nombre : \");\n\t\tscanf(\"%d\", &nombre);\n\t}\n\n\tprintf(\"Vous avez entre %d\\n\", nombre);\n\n\treturn 0;\n}\n",
          "lines": 21
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/44_saisiecontroleedowhile",
      "title": "44 saisiecontroleedowhile",
      "badge": "Exercice 44",
      "short": "exo 44",
      "files": [
        {
          "file": "saisie-controlee-do-while.c",
          "ext": "c",
          "title": "Exercice 44 : saisie controlee (do while)",
          "desc": "Meme chose que l'exercice 43, mais avec un do ... while.",
          "tip": "Le do ... while s'execute au moins une fois : plus besoin de saisie avant la boucle.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n\nint main() {\n\n\tint nombre;\n\n\tdo {\n\t\tprintf(\"Entrez un nombre entre 1 et 10 : \");\n\t\tscanf(\"%d\", &nombre);\n\t} while (nombre < 1 || nombre > 10);\n\n\tprintf(\"Vous avez entre %d\\n\", nombre);\n\n\treturn 0;\n}\n",
          "lines": 18
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/46_minmax",
      "title": "46 minmax",
      "badge": "Exercice 46",
      "short": "exo 46",
      "files": [
        {
          "file": "minmax.c",
          "ext": "c",
          "title": "Exercice 46 : min, max et nombre de fois",
          "desc": "Plus grande et plus petite note (0 a 20) d'une suite terminee par une valeur negative, avec le nombre de fois ou elles apparaissent, sans tableau.",
          "tip": "Quand une note bat le record, on remet le compteur a 1 ; quand elle l'egale, on fait +1.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n\n    int nombre;\n    int max = -1, min = 20;\n    int nbMax = 0, nbMin = 0;\n\n    printf(\"Entrez une note (-1 pour finir) : \");\n    scanf(\"%d\", &nombre);\n\n    while (nombre >= 0)\n    {\n        if (nombre > 20)\n            printf(\"Note invalide (0 a 20).\\n\");\n        else\n        {\n            if (nombre > max)        \n            {\n                max = nombre;\n                nbMax = 1;\n            }\n            else if (nombre == max)  \n                nbMax++;\n\n\n            if (nombre < min)     \n            {\n                min = nombre;\n                nbMin = 1;\n            }\n            else if (nombre == min)\n                nbMin++;\n        }\n\n        printf(\"Entrez une note (-1 pour finir) : \");\n        scanf(\"%d\", &nombre);\n    }\n\n    if (nbMax == 0) {\n        printf(\"Aucune note saisie \\n\");\n    }\n    else {\n        printf(\"Note maximale : %d attribuee %d fois \\n\", max, nbMax);\n        printf(\"Note minimale : %d attribuee %d fois \\n\", min, nbMin);\n    }\n\n\treturn 0;\n}\n",
          "lines": 52
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/47_justeprix",
      "title": "47 justeprix",
      "badge": "Exercice 47",
      "short": "exo 47",
      "files": [
        {
          "file": "juste-prix.c",
          "ext": "c",
          "title": "Exercice 47 : juste prix",
          "desc": "Le programme tire un nombre entre 1 et 1000 ; on propose des prix et il repond trop grand / trop petit jusqu'a la victoire.",
          "tip": "srand(time(NULL)) une seule fois au debut, sinon on obtient toujours le meme nombre.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main()\n{\n\tint chiffre, prix;\n\tint coups = 1;\n\t/* initialize random */\n\tsrand(time(NULL));\n\t/* nombre aleatoire de 1 a 1000 */\n\tchiffre = rand() % 1000 + 1;\n\t/* printf(\"Le nombre aleatoire est : %i\\n\", chiffre); */\n\n\tprintf(\"Devine le prix : \");\n\tscanf(\"%d\", &prix);\n\twhile (prix != chiffre) {\n\n\t\tif (prix > chiffre) {\n\t\t\tprintf(\"Trop grand, reessayez\\n\");\n\t\t}\n\t\telse if (prix < chiffre) {\n\t\t\tprintf(\"Trop petit, reessayez\\n\");\n\t\t}\n\n\t\tprintf(\"Devine le prix : \");\n\t\tscanf(\"%d\", &prix);\n\t\tcoups++;\n\t}\n\n\tprintf(\"Gagne en %d coups !\\n\", coups);\n\n\treturn 0;\n}\n",
          "lines": 36
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/48_tablewhile",
      "title": "48 tablewhile",
      "badge": "Exercice 48",
      "short": "exo 48",
      "files": [
        {
          "file": "table-while.c",
          "ext": "c",
          "title": "Exercice 48 : table while",
          "desc": "Affiche la table de T de 1 a N, T et N etant saisis au clavier.",
          "tip": "Le compteur i sert a la fois de condition d'arret et de multiplicateur.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n\n\tint T, N, i;\n\n\tprintf(\"Quelle table ? \");\n\tscanf(\"%d\", &T);\n\n\tprintf(\"Jusqu'a combien (N) ? \");\n\tscanf(\"%d\", &N);\n\n\ti = 1;\n\twhile (i <= N) {\n\t\tprintf(\"%d x %d = %d\\n\", T, i, T * i);\n\t\ti++;\n\t}\n\n\treturn 0;\n}\n",
          "lines": 23
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/49_integrale",
      "title": "49 integrale",
      "badge": "Exercice 49",
      "short": "exo 49",
      "files": [
        {
          "file": "integrale.c",
          "ext": "c",
          "title": "Exercice 49 : integrale",
          "desc": "Aire sous la courbe de x^n + b entre deux bornes, par la methode des rectangles, avec un pas dx saisi au clavier.",
          "tip": "Plus dx est petit, plus le resultat est precis (mais plus la boucle fait de tours).",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <math.h>\n\nint main()\n{\n\tint n;\n\tdouble debut, fin, dx, b, x;\n\tdouble aire = 0;\n\n\tprintf(\"n : \");\n\tscanf(\"%d\", &n);\n\tprintf(\"b (0 si pas de b) : \");\n\tscanf(\"%lf\", &b);\n\tprintf(\"Debut : \");\n\tscanf(\"%lf\", &debut);\n\tprintf(\"Fin : \");\n\tscanf(\"%lf\", &fin);\n\tprintf(\"dx : \");\n\tscanf(\"%lf\", &dx);\n\n\tif (dx <= 0) {\n\t\tprintf(\"dx doit etre positif\\n\");\n\t\treturn 1;\n\t}\n\n\tfor (x = debut; x < fin; x = x + dx) {\n\t\taire = aire + (pow(x, n) + b) * dx;\n\t}\n\n\tprintf(\"Aire = %f\\n\", aire);\n\n\treturn 0;\n}\n",
          "lines": 35
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/412_base2to10",
      "title": "412 base2to10",
      "badge": "Exercice 412",
      "short": "exo 412",
      "files": [
        {
          "file": "base2-vers-base10.c",
          "ext": "c",
          "title": "Exercice 412 : base 2 vers base 10",
          "desc": "Convertit un nombre binaire en decimal en verifiant qu'il ne contient que des 0 et des 1.",
          "tip": "On lit la chaine de droite a gauche et la puissance de 2 double a chaque chiffre.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n\nint main()\n{\n\tchar binaire[33] = \"\";\n\tint decimal = 0, puissance = 1;\n\tint chiffre;\n\tsize_t i, longueur;\n\n\tprintf(\"Entrez un nombre binaire : \");\n\tif (scanf(\"%32s\", binaire) != 1) {\n\t\tprintf(\"Erreur de saisie\\n\");\n\t\treturn 1;\n\t}\n\n\tlongueur = strlen(binaire);\n\n\tfor (i = longueur; i > 0; i--) {\n\t\tchiffre = binaire[i - 1] - '0';\n\t\tif (chiffre != 0 && chiffre != 1) {\n\t\t\tprintf(\"Ce n'est pas un nombre binaire\\n\");\n\t\t\treturn 1;\n\t\t}\n\t\tdecimal = decimal + chiffre * puissance;\n\t\tpuissance = puissance * 2;\n\t}\n\n\tprintf(\"En base 10 : %d\\n\", decimal);\n\n\treturn 0;\n}\n",
          "lines": 34
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/412_basento10",
      "title": "412 basento10",
      "badge": "Exercice 412",
      "short": "exo 412",
      "files": [
        {
          "file": "baseN-vers-base10.c",
          "ext": "c",
          "title": "Exercice 412 : base N vers base 10",
          "desc": "Convertit un nombre ecrit dans une base de 2 a 16 en decimal, en verifiant chaque chiffre.",
          "tip": "Pour les lettres : c - 'A' + 10 donne 10 pour A, 11 pour B, etc.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n\nint main()\n{\n\tchar nombre[33] = \"\";\n\tint base, chiffre, valide;\n\tint decimal, puissance;\n\tsize_t i, longueur;\n\n\tdo {\n\t\tprintf(\"Entrez la base (2 a 16) : \");\n\t\tif (scanf(\"%d\", &base) != 1)\n\t\t\tbase = 0;\n\t\twhile (getchar() != '\\n');\n\t\tif (base < 2 || base > 16)\n\t\t\tprintf(\"Base invalide, recommencez\\n\");\n\t} while (base < 2 || base > 16);\n\n\tdo {\n\t\tvalide = 1;\n\t\tdecimal = 0;\n\t\tpuissance = 1;\n\n\t\tprintf(\"Entrez un nombre en base %d : \", base);\n\t\tif (scanf(\"%32s\", nombre) != 1)\n\t\t\treturn 1;\n\n\t\tlongueur = strlen(nombre);\n\n\t\tfor (i = longueur; i > 0; i--) {\n\t\t\tchar c = nombre[i - 1];\n\n\t\t\tif (c >= '0' && c <= '9')\n\t\t\t\tchiffre = c - '0';\n\t\t\telse if (c >= 'A' && c <= 'F')\n\t\t\t\tchiffre = c - 'A' + 10;\n\t\t\telse if (c >= 'a' && c <= 'f')\n\t\t\t\tchiffre = c - 'a' + 10;\n\t\t\telse\n\t\t\t\tchiffre = -1;\n\n\t\t\tif (chiffre < 0 || chiffre >= base) {\n\t\t\t\tprintf(\"'%c' n'est pas un chiffre valide en base %d, recommencez\\n\", c, base);\n\t\t\t\tvalide = 0;\n\t\t\t\tbreak;\n\t\t\t}\n\n\t\t\tdecimal = decimal + chiffre * puissance;\n\t\t\tpuissance = puissance * base;\n\t\t}\n\t} while (valide == 0);\n\n\tprintf(\"En base 10 : %d\\n\", decimal);\n\n\treturn 0;\n}\n",
          "lines": 59
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 4 · Itératives et répétitives",
      "path": "exercices/feuille-04_iteratives-et-repetitives/414_sommebinaire",
      "title": "414 sommebinaire",
      "badge": "Exercice 414",
      "short": "exo 414",
      "files": [
        {
          "file": "somme-binaire.c",
          "ext": "c",
          "title": "Exercice 414 : somme binaire",
          "desc": "Additionne deux nombres binaires (avec controle de saisie) et affiche le resultat en base 10 et en binaire.",
          "tip": "Pense a remettre la puissance a 1 avant chaque nouvelle conversion.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n\nint main()\n{\n\tchar nombre[31] = \"\";\n\tint valeur[2];\n\tint bits[32];\n\tint k, n, chiffre, valide, decimal, puissance, somme;\n\tsize_t i, longueur;\n\n\tfor (k = 0; k < 2; k++) {\n\t\tdo {\n\t\t\tvalide = 1;\n\t\t\tdecimal = 0;\n\t\t\tpuissance = 1;\n\t\t\tprintf(\"Entrez le nombre binaire %d : \", k + 1);\n\t\t\tif (scanf(\"%30s\", nombre) != 1)\n\t\t\t\treturn 1;\n\t\t\tlongueur = strlen(nombre);\n\t\t\tfor (i = longueur; i > 0; i--) {\n\t\t\t\tchiffre = nombre[i - 1] - '0';\n\t\t\t\tif (chiffre != 0 && chiffre != 1) {\n\t\t\t\t\tprintf(\"Ce n'est pas un nombre binaire, recommencez\\n\");\n\t\t\t\t\tvalide = 0;\n\t\t\t\t\tbreak;\n\t\t\t\t}\n\t\t\t\tdecimal = decimal + chiffre * puissance;\n\t\t\t\tpuissance = puissance * 2;\n\t\t\t}\n\t\t} while (valide == 0);\n\t\tvaleur[k] = decimal;\n\t}\n\n\tsomme = valeur[0] + valeur[1];\n\tprintf(\"Somme en base 10 : %d\\n\", somme);\n\n\tn = 0;\n\tdo {\n\t\tbits[n] = somme % 2;\n\t\tn = n + 1;\n\t\tsomme = somme / 2;\n\t} while (somme > 0);\n\n\tprintf(\"Somme en binaire : \");\n\tfor (k = n - 1; k >= 0; k--)\n\t\tprintf(\"%d\", bits[k]);\n\tprintf(\"\\n\");\n\n\treturn 0;\n}\n",
          "lines": 53
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/50_tvamultichoix",
      "title": "50 tvamultichoix",
      "badge": "Exercice 50",
      "short": "exo 50",
      "files": [
        {
          "file": "tva-multichoix.c",
          "ext": "c",
          "title": "Exercice 50 : TVA multichoix",
          "desc": "Prix TTC selon le code TVA (5,5 %, 20 % ou 33 %), avec une remise de 20 % au-dela de 500 produits de luxe.",
          "tip": "La remise s'applique toujours avant les taxes.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n\nint main() {\n\t/*prix hors taxe */ float pht, total, taux;\n\tint quantite, code;\n\n\n\tprintf(\"Ajoute le prix hors taxe :\\n\");\n\tscanf(\"%f\", &pht);\n\n\tprintf(\"Ajoute la quantite du produit :\\n\");\n\tscanf(\"%d\", &quantite);\n\n\tdo {\n\t\tprintf(\"Saisir le code pour la taxe 1,2,3:\\n\");\n\t\tprintf(\"1 : TVA a 5,5 %%\\n\");\n\t\tprintf(\"2 : TVA a 20 %%\\n\");\n\t\tprintf(\"3 : TVA a 33 %%\\n\");\n\t\tscanf(\"%d\", &code);\n\n\t} while (code > 3 || code < 1);\n\n\t// taux selon le code\n\tif (code == 1) {\n\t\ttaux = 0.055;\n\t}\n\telse if (code == 2) {\n\t\ttaux = 0.20;\n\t}\n\telse {\n\t\ttaux = 0.33;\n\t}\n\n\t// total hors taxe\n\ttotal = pht * quantite;\n\n\t// remise de 20 % si plus de 500 produits de luxe (toujours avant les taxes)\n\tif (quantite > 500 && code == 3) {\n\t\ttotal = total * 0.80;\n\t}\n\n\t// prix TTC\n\ttotal = total * (1 + taux);\n\tprintf(\"Prix TTC : %.2f euros\\n\", total);\n\n\treturn 0;\n}\n",
          "lines": 50
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/51_factosomme",
      "title": "51 factosomme",
      "badge": "Exercice 51",
      "short": "exo 51",
      "files": [
        {
          "file": "factosomme.c",
          "ext": "c",
          "title": "Exercice 51 : factosomme",
          "desc": "Menu : factorielle d'un nombre, somme de 0 a ce nombre, somme des nombres pairs, quitter.",
          "tip": "La factorielle grandit tres vite : on la stocke dans un double pour depasser les limites d'un int.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n#include <math.h>\n\nint main() {\n\tint nmb, n, somme;\n\tdouble resultat = 1.00;\n\n\tdo {\n\t\tprintf(\"Tape 1 : La factorielle d'un nombre \\n\");\n\t\tprintf(\"Tape 2 : La somme de la suite d'un nombre de 0 a ce nombre  \\n\");\n\t\tprintf(\"Tape 3 : La somme de la suite des nombres pairs de 2 a ce nombre \\n\");\n\t\tprintf(\"Tape 4 : Pour Quitter \\n\");\n\t\tscanf(\"%d\", &nmb);\n\n\t\tswitch (nmb) {\n\t\tcase 1:\n\t\t\tprintf(\"Tape un nombre... \\n\");\n\t\t\tscanf(\"%d\", &n);\n\n\t\t\tif (n < 0 || n > 170) {\n\t\t\t\tprintf(\"Impossible : entre 0 et 170\\n\");\n\t\t\t}\n\t\t\telse {\n\t\t\t\tresultat = 1;\n\t\t\t\tfor (int i = 2; i <= n; i++)\n\t\t\t\t\tresultat *= i;\n\t\t\t\tprintf(\"La factorielle de %d est %.0lf\\n\", n, resultat);\n\t\t\t}\n\t\t\tbreak;\n\t\tcase 2:\n\t\t\tprintf(\"Tape un nombre :\\n\");\n\t\t\tscanf(\"%d\", &n);\n\n\t\t\tsomme = 0;\n\t\t\tfor (int i = 1; i <= n; i++)\n\t\t\t\tsomme += i;\n\n\t\t\tprintf(\"La somme de 0 a %d est %d\\n\", n, somme);\n\t\t\tbreak;\n\t\tcase 3:\n\t\t\tprintf(\"Tape un nombre... \\n\");\n\t\t\tscanf(\"%d\", &n);\n\n\t\t\tsomme = 0;\n\t\t\tfor (int i = 2; i <= n; i += 2)\n\t\t\t\tsomme += i;\n\n\t\t\tprintf(\"La somme des nombres pairs de 2 a %d est %d\\n\", n, somme);\n\t\t\tbreak;\n\t\tcase 4:\n\t\t\tprintf(\"Au revoir... \\n\");\n\t\t\tbreak;\n\t\tdefault:\n\t\t\tprintf(\"\\nIl faut choisir entre 1 et 4 !\\n\\n\");\n\t\t\tbreak;\n\t\t}\n\n\t} while (nmb != 4);\n\n\treturn 0;\n\n\n}\n",
          "lines": 66
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/52_jeu-de-des",
      "title": "52 jeu-de-des",
      "badge": "Exercice 52",
      "short": "exo 52",
      "files": [
        {
          "file": "jeu-de-des.c",
          "ext": "c",
          "title": "Exercice 52 : jeu de des",
          "desc": "L'ordinateur fait trois tirages de 1 a 6 et dessine chaque de avec un switch.",
          "tip": "rand() % 6 + 1 donne un nombre entre 1 et 6.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main() {\n\n\tsrand(time(NULL));\n\tfor (int tirage = 1; tirage <= 3; tirage++) {\n\t\tint de = rand() % 6 + 1;\n\n\t\tprintf(\"Tirage %d :\\n\", tirage);\n\t\tprintf(\" _______\\n\");\n\n\t\tswitch (de) {\n\t\tcase 1:\n\t\t\tprintf(\"|       |\\n\");\n\t\t\tprintf(\"|   o   |\\n\");\n\t\t\tprintf(\"|       |\\n\");\n\t\t\tbreak;\n\t\tcase 2:\n\t\t\tprintf(\"|o      |\\n\");\n\t\t\tprintf(\"|       |\\n\");\n\t\t\tprintf(\"|      o|\\n\");\n\t\t\tbreak;\n\t\tcase 3:\n\t\t\tprintf(\"|o      |\\n\");\n\t\t\tprintf(\"|   o   |\\n\");\n\t\t\tprintf(\"|      o|\\n\");\n\t\t\tbreak;\n\t\tcase 4:\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tprintf(\"|       |\\n\");\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tbreak;\n\t\tcase 5:\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tprintf(\"|   o   |\\n\");\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tbreak;\n\t\tcase 6:\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tprintf(\"|o     o|\\n\");\n\t\t\tbreak;\n\t\t}\n\n\t\tprintf(\"|_______|\\n\");\n\t\tprintf(\"\\n\");\n\t}\n\n\treturn 0;\n}\n",
          "lines": 54
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/53_format-date",
      "title": "53 format-date",
      "badge": "Exercice 53",
      "short": "exo 53",
      "files": [
        {
          "file": "format-date.c",
          "ext": "c",
          "title": "Exercice 53 : format de date",
          "desc": "Transforme une date AAAA/MM/JJ en phrase : Nous sommes le 12 mars 1995.",
          "tip": "On lit la chaine en partant de la fin et on s'arrete a chaque '/'.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <math.h>\n\nint main() {\n\n\tchar mdate[32], moich[32];\n\tint jour = 0, mois = 0, annee = 0, index = 0, expo = 0;\n\tint longueur;\n\tprintf(\"Entrer une date sous forme AAAA/MM/JJ : \\n\");\n\tscanf(\"%s\", mdate);\n\t//traitement\n\n\tlongueur = strlen(mdate) - 1;\n\twhile (mdate[longueur] != '/') {\n\t\tjour = jour + (mdate[longueur] - 48) * pow(10, expo);\n\t\texpo++;\n\t\tlongueur--;\n\t}\n\tprintf(\"jour : %d\\n\", jour);\n\n\tlongueur--;\n\texpo = 0;\n\n\twhile (mdate[longueur] != '/') {\n\t\tmois = mois + (mdate[longueur] - 48) * pow(10, expo);\n\t\texpo++;\n\t\tlongueur--;\n\t}\n\tprintf(\"mois : %d\\n\", mois);\n\n\tlongueur--;\n\texpo = 0;\n\n\twhile (longueur >= 0) {\n\t\tannee = annee + (mdate[longueur] - 48) * pow(10, expo);\n\t\texpo++;\n\t\tlongueur--;\n\t}\n\tprintf(\"annee : %d\\n\", annee);\n\n\tswitch (mois) {\n\tcase 1 :\n\t\tstrcpy(moich, \"janvier\");\n\t\t\tbreak;\n\tcase 2 :\n\t\tstrcpy(moich, \"février\");\n\t\t\tbreak;\n\tcase 3:\n\t\tstrcpy(moich, \"mars\");\n\t\t\tbreak;\n\tcase 4:\n\t\tstrcpy(moich, \"avril\");\n\t\t\tbreak;\n\tcase 5:\n\t\tstrcpy(moich, \"mai\");\n\t\t\tbreak;\n\tcase 6:\n\t\tstrcpy(moich, \"juin\");\n\t\t\tbreak;\n\tcase 7:\n\t\tstrcpy(moich, \"juillet\");\n\t\t\tbreak;\n\tcase 8:\n\t\tstrcpy(moich, \"aout\");\n\t\t\tbreak;\n\tcase 9:\n\t\tstrcpy(moich, \"septembre\");\n\t\t\tbreak;\n\tcase 10:\n\t\tstrcpy(moich, \"octobre\");\n\t\t\tbreak;\n\tcase 11:\n\t\tstrcpy(moich, \"novembre\");\n\t\t\tbreak;\n\tcase 12:\n\t\tstrcpy(moich, \"decembre\");\n\t\t\tbreak;\n\tdefault:\n\t\tstrcpy(moich, \"???\");\n\t\tbreak;\n\t}\n\n\t//résultat\n\tprintf(\"Nous sommes le %d %s %d\\n\", jour, moich, annee);\n\n\treturn 0;\n}\n",
          "lines": 91
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/54_operlit",
      "title": "54 operlit",
      "badge": "Exercice 54",
      "short": "exo 54",
      "files": [
        {
          "file": "operation-litterale.c",
          "ext": "c",
          "title": "Exercice 54 : operation litterale",
          "desc": "Saisie de deux nombres et d'un operateur (+, -, *, /), puis affichage du resultat.",
          "tip": "Mets un espace dans scanf(\" %c\", ...) pour ignorer la touche Entree restee dans le buffer.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <math.h>\n#include <string.h>\n\nint main() {\n\n\tfloat nmb1, nmb2, resultat, r;\n\tchar calc;\n\tr = 0;\n\n\tprintf(\"Entrer le 1er nombre : \\n\");\n\tscanf(\" %f\", &nmb1);\n\tprintf(\"Entrer le 2eme nombre : \\n\");\n\tscanf(\" %f\", &nmb2);\n\n\t//l'espace dans \" %c\" vide le buffer clavier\n\t//avec un switch on vérifie si c'est un + ou - etc.\n\tdo {\n\t\tprintf(\"Entrer l'operateur (+, -, * ou /) : \\n\");\n\t\tscanf(\" %c\", &calc);\n\t\tswitch (calc) {\n\t\tcase '+':\n\t\t\tresultat = nmb1 + nmb2;\n\t\t\tr = 1;\n\t\t\tbreak;\n\n\t\tcase '/':\n\t\t\tif (nmb2 == 0) {\n\t\t\t\tprintf(\"Erreur : division par 0 impossible\\n\");\n\t\t\t\treturn 1;\n\t\t\t}\n\t\t\tresultat = nmb1 / nmb2;\n\t\t\tr = 1;\n\t\t\tbreak;\n\n\t\tcase '-':\n\t\t\tresultat = nmb1 - nmb2;\n\t\t\tr = 1;\n\t\t\tbreak;\n\n\t\tcase '*':\n\t\t\tresultat = nmb1 * nmb2;\n\t\t\tr = 1;\n\t\t\tbreak;\n\n\t\tdefault:\n\t\t\tprintf(\"Erreur : operateur inconnu, recommencez\\n\");\n\t\t\tbreak;\n\t\t}\n\t} while (r == 0);\n\n\tprintf(\"%5.2f %c %5.2f = %5.2f\\n\", nmb1, calc, nmb2, resultat);\n\treturn 0;\n}\n",
          "lines": 56
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 5 · Structures de choix",
      "path": "exercices/feuille-05_structures-de-choix/55_operlit2",
      "title": "55 operlit2",
      "badge": "Exercice 55",
      "short": "exo 55",
      "files": [
        {
          "file": "operation-litterale-2.c",
          "ext": "c",
          "title": "Exercice 55 : operation litterale 2",
          "desc": "On tape le calcul d'un bloc (ex. 123+50) ; le programme le decoupe caractere par caractere et calcule.",
          "tip": "chaine[i] - '0' (ou - 48) transforme le caractere '7' en nombre 7.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\n#include <math.h>\n\nint main() {\n\n\tchar chaine[32], calc;\n\tint nmb1 = 0, nmb2 = 0, expo = 0, longueur;\n\tfloat resultat = 0;\n\n\tprintf(\"Entrer un calcul comme (123+50) : \\n\");\n\tscanf(\"%s\", chaine);\n\n\t//traitement\n\tlongueur = strlen(chaine) - 1;\n\n\twhile (chaine[longueur] >= '0' && chaine[longueur] <= '9') {\n\t\tnmb2 = nmb2 + (chaine[longueur] - 48) * pow(10, expo);\n\t\tlongueur--;\n\t\texpo++;\n\t}\n\tprintf(\"nmb2 : %d\\n\", nmb2);\n\n\tcalc = chaine[longueur];\n\tprintf(\"operateur : %c\\n\", calc);\n\tlongueur--;\n\texpo = 0;\n\n\twhile (longueur >= 0) {\n\t\tnmb1 = nmb1 + (chaine[longueur] - 48) * pow(10, expo);\n\t\tlongueur--;\n\t\texpo++;\n\t}\n\tprintf(\"nmb1 : %d\\n\", nmb1);\n\n\tswitch (calc) {\n\tcase '+':\n\t\tresultat = nmb1 + nmb2;\n\t\tbreak;\n\tcase '-':\n\t\tresultat = nmb1 - nmb2;\n\t\tbreak;\n\tcase '*':\n\t\tresultat = nmb1 * nmb2;\n\t\tbreak;\n\tcase '/':\n\t\tif (nmb2 == 0) {\n\t\t\tprintf(\"Erreur : diviser par 0 est impossible\\n\");\n\t\t\treturn 0;\n\t\t}\n\t\tresultat = (float)nmb1 / nmb2;\n\t\tbreak;\n\tdefault:\n\t\tprintf(\"Erreur : l'operation est inconnu\\n\");\n\t\treturn 0;\n\t}\n\n\tprintf(\"Cette operation a pour resultat : %d %c %d = %g\\n\", nmb1, calc, nmb2, resultat);\n\n\treturn 0;\n}\n",
          "lines": 63
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 6 · Boucles",
      "path": "exercices/feuille-06_boucles/63_automodif",
      "title": "63 automodif",
      "badge": "Exercice 63",
      "short": "exo 63",
      "files": [
        {
          "file": "automodif.c",
          "ext": "c",
          "title": "Exercice 63 : automodif",
          "desc": "Affiche 10 11 12 13 14 15, puis 20 21 ... 25, etc. avec deux boucles imbriquees.",
          "tip": "La boucle exterieure fait les lignes (dizaines), la boucle interieure les colonnes (unites).",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n\nint main() {\n\n\tint nmb;\n\n\tprintf(\"Entrer le nombre :\\n\");\n\tscanf(\"%d\", &nmb);\n\n\tfor (int ligne = 10; ligne <= nmb * 10; ligne += 10)\n\t{\n\t\tfor (int colonne = 0; colonne <= 5; colonne++)\n\t\t{\n\t\t\tprintf(\"%d \", ligne + colonne);\n\t\t}\n\t\tprintf(\"\\n\");\n\t}\n\n\treturn 0;\n}\n",
          "lines": 22
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 7 · Modules et procédures",
      "path": "exercices/feuille-07_modules-et-procedures/74_balle",
      "title": "74 balle",
      "badge": "Exercice 74",
      "short": "exo 74",
      "files": [
        {
          "file": "balle.c",
          "ext": "c",
          "title": "Exercice 74 : balle de ping-pong",
          "desc": "Une balle 'O' rebondit sur les bords de l'ecran (110 colonnes, 24 lignes) et s'arrete apres 1300 deplacements.",
          "tip": "Utilise windows.h : il faut le lancer dans Visual Studio, pas dans un compilateur en ligne.",
          "code": "#include <stdio.h>\n#include <windows.h>\n\nvoid Position(int C, int L)\n{\n\tCOORD pos;\n\tpos.X = (SHORT)(C - 1);\n\tpos.Y = (SHORT)(L - 1);\n\tSetConsoleCursorPosition(GetStdHandle(STD_OUTPUT_HANDLE), pos);\n}\n\nint main()\n{\n\tint C = 1, L = 1;\n\tint dC = 1, dL = 1;\n\tint deplacements = 0;\n\twhile (deplacements < 1300) {\n\t\tPosition(C, L);\n\t\tprintf(\"O\");\n\t\tSleep(30);\n\t\tPosition(C, L);\n\t\tprintf(\" \");\n\n\t\tC = C + dC;\n\t\tL = L + dL;\n\n\t\tif (C == 1 || C == 110)\n\t\t\tdC = -dC;\n\t\tif (L == 1 || L == 24)\n\t\t\tdL = -dL;\n\n\t\tdeplacements++;\n\t}\n\n\treturn 0;\n}\n",
          "lines": 37
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 7 · Modules et procédures",
      "path": "exercices/feuille-07_modules-et-procedures/79_science",
      "title": "79 science",
      "badge": "Exercice 79",
      "short": "exo 79",
      "files": [
        {
          "file": "science.c",
          "ext": "c",
          "title": "Exercice 79 : science (menu)",
          "desc": "Menu : hypotenuse, distance entre deux points, distance d'un eclair, milles marins en km, avec des procedures et des pointeurs.",
          "tip": "Passage par adresse : la procedure ecrit le resultat dans *hypo, la variable de main() est modifiee.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n#include \"science.h\"\n\nint main(void) {\n    float co, ca, resultat, hypot, milles;\n    int x1, y1, x2, y2, sec, dist_m;\n    int choix = 0;\n    hypot = 0;\n    resultat = 0;\n\n    while (choix != 5) {\n        printf(\"Valeur de l'hypo taper 1 : \\n\");\n        printf(\"Distance entre deux points dans un repere orthonorme taper 2 : \\n\");\n        printf(\"Distance qui separe le point d'impact d'un eclair taper 3 : \\n\");\n        printf(\"Calcul d'une distance saisie en milles marin en km taper 4 : \\n\");\n        printf(\"Quitter taper 5 : \\n\");\n        scanf(\"%d\", &choix);\n\n        switch (choix) {\n        case 1: {\n            hypot = 0;\n            printf(\"Saisir la valeur du co :\\n\");\n            scanf(\"%f\", &co);\n            printf(\"Cote adjacent de ca :\\n\");\n            scanf(\"%f\", &ca);\n\n            hypo(co, ca, &hypot);\n            printf(\"La valeur est de %6.2f \\n\\n\", hypot);\n            break;\n        }\n        case 2: {\n            resultat = 0;\n            printf(\"Saisir X1 :\\n\");\n            scanf(\"%d\", &x1);\n            printf(\"Saisir Y1 :\\n\");\n            scanf(\"%d\", &y1);\n            printf(\"Saisir X2 :\\n\");\n            scanf(\"%d\", &x2);\n            printf(\"Saisir Y2 :\\n\");\n            scanf(\"%d\", &y2);\n\n            distance(x1, y1, x2, y2, &resultat);\n            printf(\"La distance entre les deux points est de %6.2f \\n\\n\", resultat);\n            break;\n        }\n        case 3: {\n            dist_m = 0;\n            printf(\"Saisir le nombre de secondes entre l'eclair et le tonnerre :\\n\");\n            scanf(\"%d\", &sec);\n\n            disteclair(sec, &dist_m);\n            printf(\"L'eclair est tombe a %d metres \\n\\n\", dist_m);\n            break;\n        }\n        case 4: {\n            printf(\"Saisir la distance en milles marins :\\n\");\n            scanf(\"%f\", &milles);\n\n            distmille(&milles);\n            printf(\"La distance est de %6.3f km \\n\\n\", milles);\n            break;\n        }\n        case 5: {\n            printf(\"Au revoir\\n\");\n            break;\n        }\n        default: {\n            printf(\"Choix invalide.\\n\\n\");\n            break;\n        }\n        }\n    }\n\n    return 0;\n}\n\nvoid hypo(float co, float ca, float* hypo) {\n    *hypo = sqrtf(powf(co, 2) + powf(ca, 2));\n}\n\nvoid distance(int X1, int Y1, int X2, int Y2, float* dist) {\n    *dist = sqrtf(powf((float)(X2 - X1), 2) + powf((float)(Y2 - Y1), 2));\n}\n\nvoid disteclair(int sec, int* dist) {\n    *dist = sec * 330;\n}\n\nvoid distmille(float* dist) {\n    *dist = (*dist * 1852.0f) / 1000.0f;\n}\n",
          "lines": 95
        },
        {
          "file": "science.h",
          "ext": "h",
          "title": "Exercice 79 : prototypes (science.h)",
          "desc": "Les prototypes des quatre procedures de l'exercice science.",
          "tip": "Un .h contient les prototypes ; le code des fonctions reste dans le .c.",
          "code": "#pragma once\n#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n\nvoid hypo(float co, float ca, float* hypo);\nvoid distance(int X1, int Y1, int X2, int Y2, float* dist);\nvoid disteclair(int sec, int* dist);\nvoid distmille(float* dist);\n",
          "lines": 11
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 10 · Tableaux tris et recherches",
      "path": "exercices/feuille-10_tableaux-tris-et-recherches/100_exotableaupoint",
      "title": "100 exotableaupoint",
      "badge": "Exercice 100",
      "short": "exo 100",
      "files": [
        {
          "file": "exo-tableau.c",
          "ext": "c",
          "title": "Exercice 100 : tableau de 100 elements (menu)",
          "desc": "Tableau de 100 nombres aleatoires (1 a 1000) et un menu : n-ieme element, pairs, somme, maxi, mini, recherche, nombres premiers, echange de deux cases.",
          "tip": "Pour l'utilisateur les cases vont de 1 a 100, mais en C elles vont de 0 a 99 : d'ou le tab[n - 1].",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main() {\n\n\tint tab[100];\n\tint choix, n, a, b, temp;\n\tint somme, max, min, trouve, premier;\n\n\tsrand(time(NULL));\n\tfor (int i = 0; i < 100; i++) {\n\t\ttab[i] = rand() % 1000 + 1;\n\t}\n\n\tdo {\n\t\tprintf(\"\\n1 : Afficher le nieme element\\n\");\n\t\tprintf(\"2 : Afficher les nombres pairs\\n\");\n\t\tprintf(\"3 : Afficher la somme des elements\\n\");\n\t\tprintf(\"4 : Afficher la valeur maxi\\n\");\n\t\tprintf(\"5 : Afficher la valeur mini\\n\");\n\t\tprintf(\"6 : Chercher si un nombre existe\\n\");\n\t\tprintf(\"7 : Afficher les nombres premiers\\n\");\n\t\tprintf(\"8 : Inverser deux valeurs\\n\");\n\t\tprintf(\"9 : Quitter\\n\");\n\t\tscanf(\"%d\", &choix);\n\n\t\tswitch (choix) {\n\n\t\tcase 1:\n\t\t\tprintf(\"Quel element (1 a 100) ? \");\n\t\t\tscanf(\"%d\", &n);\n\t\t\tif (n < 1 || n > 100)\n\t\t\t\tprintf(\"Position invalide\\n\");\n\t\t\telse\n\t\t\t\tprintf(\"L'element %d vaut %d\\n\", n, tab[n - 1]);\n\t\t\tbreak;\n\n\n\t\tcase 2:\n\t\t\tprintf(\"Tous les nombres pairs : \\n\");\n\t\t\tfor (int i = 0; i < 100; i++) {\n\t\t\t\tif (tab[i] % 2 == 0)\n\t\t\t\t\tprintf(\"%d \", tab[i]);\n\t\t\t}\n\t\t\tprintf(\"\\n\");\n\t\t\tbreak;\n\n\t\tcase 3:\n\t\t\tsomme = 0;\n\t\t\tfor (int i = 0; i < 100; i++)\n\t\t\t\tsomme += tab[i];\n\t\t\tprintf(\"La somme des elements est %d\\n\", somme);\n\t\t\tbreak;\n\n\t\tcase 4:\n\t\t\tmax = tab[0];\n\t\t\tfor (int i = 1; i < 100; i++)\n\t\t\t\tif (tab[i] > max)\n\t\t\t\t\tmax = tab[i];\n\t\t\tprintf(\"La valeur maxi est %d\\n\", max);\n\t\t\tbreak;\n\n\t\tcase 5:\n\t\t\tmin = tab[0];\n\t\t\tfor (int i = 1; i < 100; i++)\n\t\t\t\tif (tab[i] < min)\n\t\t\t\t\tmin = tab[i];\n\t\t\tprintf(\"La valeur mini est %d\\n\", min);\n\t\t\tbreak;\n\n\t\tcase 6:\n\t\t\tprintf(\"Quel nombre cherches-tu ? \");\n\t\t\tscanf(\"%d\", &n);\n\t\t\ttrouve = 0;\n\t\t\tfor (int i = 0; i < 100; i++)\n\t\t\t\tif (tab[i] == n)\n\t\t\t\t\ttrouve = 1;\n\t\t\tif (trouve == 1)\n\t\t\t\tprintf(\"Vrai : %d est dans le tableau\\n\", n);\n\t\t\telse\n\t\t\t\tprintf(\"Faux : %d n'est pas dans le tableau\\n\", n);\n\t\t\tbreak;\n\n\n\t\tcase 7:\n\t\t\tprintf(\"Nombres premiers : \");\n\t\t\tfor (int i = 0; i < 100; i++) {\n\t\t\t\tpremier = 1;\n\t\t\t\tif (tab[i] < 2)\n\t\t\t\t\tpremier = 0;              // 1 n'est pas premier\n\t\t\t\tfor (int d = 2; d < tab[i]; d++) {\n\t\t\t\t\tif (tab[i] % d == 0)\n\t\t\t\t\t\tpremier = 0;          // un diviseur trouvé\n\t\t\t\t}\n\t\t\t\tif (premier == 1)\n\t\t\t\t\tprintf(\"%d \", tab[i]);\n\t\t\t}\n\t\t\tprintf(\"\\n\");\n\t\t\tbreak;\n\n\t\tcase 8:\n\t\t\tprintf(\"Premiere place (1 a 100) : \");\n\t\t\tscanf(\"%d\", &a);\n\t\t\tprintf(\"Deuxieme place (1 a 100) : \");\n\t\t\tscanf(\"%d\", &b);\n\t\t\tif (a < 1 || a > 100 || b < 1 || b > 100) {\n\t\t\t\tprintf(\"Position invalide\\n\");\n\t\t\t}\n\t\t\telse {\n\t\t\t\ttemp = tab[a - 1];\n\t\t\t\ttab[a - 1] = tab[b - 1];\n\t\t\t\ttab[b - 1] = temp;\n\t\t\t\tprintf(\"Echange fait : place %d = %d, place %d = %d\\n\", a, tab[a - 1], b, tab[b - 1]);\n\t\t\t}\n\t\t\tbreak;\n\n\t\tcase 9:\n\t\t\tprintf(\"Au revoir\\n\");\n\t\t\tbreak;\n\n\t\tdefault:\n\t\t\tprintf(\"Choix invalide\\n\");\n\t\t\tbreak;\n\t\t}\n\n\t} while (choix != 9);\n\n\treturn 0;\n}\n",
          "lines": 132
        }
      ]
    },
    {
      "section": "exercices",
      "group": "Feuille 10 · Tableaux tris et recherches",
      "path": "exercices/feuille-10_tableaux-tris-et-recherches/104_tribulleseqetdico",
      "title": "104 tribulleseqetdico",
      "badge": "Exercice 104",
      "short": "exo 104",
      "files": [
        {
          "file": "recherche-dichotomique.c",
          "ext": "c",
          "title": "Exercice 104 : recherche dichotomique",
          "desc": "Recherche d'un nombre dans un tableau trie en coupant la zone de recherche en deux a chaque coup.",
          "tip": "La dichotomie ne marche que sur un tableau trie.",
          "code": "#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n\nint main()\n{\n\tint tab[10] = { 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 };\n\tint debut = 0, fin = 9, milieu;\n\tint cherche, trouve = 0, coups = 0;\n\n\tprintf(\"Quel nombre cherches-tu ? \");\n\tscanf(\"%d\", &cherche);\n\n\twhile (debut <= fin && trouve == 0) {\n\t\tmilieu = (debut + fin) / 2;\n\t\tcoups++;\n\t\tprintf(\"Coup %d : on regarde la case %d qui vaut %d\\n\", coups, milieu, tab[milieu]);\n\n\t\tif (tab[milieu] == cherche) {\n\t\t\ttrouve = 1;\n\t\t}\n\t\telse if (tab[milieu] < cherche) {\n\t\t\tdebut = milieu + 1;\n\t\t}\n\t\telse {\n\t\t\tfin = milieu - 1;\n\t\t}\n\t}\n\n\tif (trouve == 1)\n\t\tprintf(\"Trouve a la case %d en %d coups !\\n\", milieu, coups);\n\telse\n\t\tprintf(\"%d n'est pas dans le tableau.\\n\", cherche);\n\n\treturn 0;\n}\n",
          "lines": 36
        }
      ]
    }
  ]
};
