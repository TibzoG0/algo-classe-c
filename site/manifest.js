window.ALGO_DATA = {
  "generatedAt": "2026-12-04T13:58:21.551Z",
  "totalAlgos": 29,
  "totalDays": 7,
  "days": [
    {
      "date": "2026-12-04",
      "dateLabel": "4 décembre 2026",
      "theme": "Tableaux",
      "slug": "2026-12-04_tableaux",
      "algos": [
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
      "date": "2026-12-04",
      "dateLabel": "4 décembre 2026",
      "theme": "Tableau modulaire",
      "slug": "2026-12-04_tableau-modulaire",
      "algos": [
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
      "date": "2026-11-30",
      "dateLabel": "30 novembre 2026",
      "theme": "Fonctions et procedures",
      "slug": "2026-11-30_fonctions-et-procedures",
      "algos": [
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
      "date": "2026-11-17",
      "dateLabel": "17 novembre 2026",
      "theme": "TVA et conversion",
      "slug": "2026-11-17_tva-et-conversion",
      "algos": [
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
      "date": "2026-11-16",
      "dateLabel": "16 novembre 2026",
      "theme": "Binaire et bases",
      "slug": "2026-11-16_binaire-et-bases",
      "algos": [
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
      "date": "2026-11-12",
      "dateLabel": "12 novembre 2026",
      "theme": "Boucles et jeux",
      "slug": "2026-11-12_boucles-et-jeux",
      "algos": [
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
      "date": "2026-11-06",
      "dateLabel": "6 novembre 2026",
      "theme": "Bases du C",
      "slug": "2026-11-06_bases-du-c",
      "algos": [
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
    }
  ]
};
