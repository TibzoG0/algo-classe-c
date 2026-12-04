#include <stdio.h>
#include <stdlib.h>
#include "tableau3.h"

int main()
{
        int element[100],choix =0, dernier, valeur, indice, place;
        // initialise le tableau avec 50 entiers aléatoires de 1 à 1000
        init(element, &dernier);

        // je trie le tableau
        trier(element , dernier);

        /* 130 = é
          133 = à
          138 = è
          135 = ç
          136 = ê  */
    while(choix != 10)
    {
        printf("Afficher le nieme %cl%cment : Taper 1  \n",130,130);
        printf("Inserer un nouvel %cl%cment dans la liste tri%ce (%c sa place) : Taper 2 \n",130,130,130,133);
       	printf("Supprimer un %cl%cment  dans la liste avec compression de la liste: Taper 3  \n",130,130);
      	printf("Chercher un %cl%cment  de facon s%cquentielle et afficher sa place dans le tableau : Taper 4  \n",130,130,130);
        printf("Chercher un %cl%cment  de facon dichotomique et afficher sa place dans le tableau : Taper 5 \n",130,130);
        printf("Lister les %cl%cments  : Taper 6 \n",130,130);
        printf("Afficher vrai ou faux si un nombre entre au clavier existe : Taper 7  \n");
        printf("Pour quitter : Taper 9 \n");

        printf("Votre choix : ");
        scanf("%d", &choix);
        switch(choix)
        {
        case 1 :
            afficheelem(element, dernier);
            break ;
        case 2 :
            printf("Entre une nouvelle valeur : ");
            scanf("%d", &valeur);
            inserer(valeur, element, &dernier);

            break ;
        case 3 :
            printf("Entre indice d'une valeur  : ");
            scanf("%d", &indice);
            //procedure
            supprimer(indice, element, &dernier);

            break ;
        case 4 :
            printf("Entre une nouvelle valeur : ");
            scanf("%d", &valeur);
            //fonction
            place = cherche(valeur, element, dernier);
            if(place == -1)
               printf("la valeur %d est inexistante \n\n", valeur);
            else
               printf("La place de %d est : %d\n\n", valeur, place);

            break ;
        case 5 :
            printf("Entre une nouvelle valeur : ");
            scanf("%d", &valeur);
            //fonction
            place = recherchedico(element,valeur,dernier);

            if(element[place] != valeur)
               printf("la valeur %d est inexistante \n\n", valeur);
            else
               printf("La place de %d est : %d\n\n", valeur, place);
            break ;
        case 6 :
            lister(element, dernier);

            break ;
        case 7 :


            break ;
 ;
        case 9 :
           printf("Merci de votre visite...\n");
            break ;

        default :
            printf("Erreur de saisie...\n");
            break;
        }
    }
    return 0;
}
