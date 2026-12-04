#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

int main()
{
    srand(time(NULL));
    int i = 0;
    int a, b, temp;
    int choix = 0, dernier = 0, num, somme, max, min, premier, d;
    int element[100];
    // alimenter mon tableau de valeur aléatoires
    for(int i = 0; i <= 49; i++)
    {
        element[i]= (rand()%1000)+1;
        dernier=i;
    }

    while(choix != 10)
    {
printf("Afficher le nieme element : Taper 1 \n");
printf("Afficher les nombres pairs : Taper 2  \n");
printf("Afficher la somme des éléments : Taper 3  \n");
printf("Afficher les valeurs maxi et mini : Taper 4  \n");
printf("Insérer un élément en queue : Taper 5  \n");
printf("Afficher les nombres premiers : Taper 6 \n");
printf("Inverser deux valeurs dans le tableau à partir de leur place : Taper 7 \n");
printf("Trier le tableau et afficher la liste : Taper 8 \n");
printf("Afficher la liste : Taper 9 \n");
printf("Pour quitter : Taper 10 \n");

        scanf("%d",&choix);
        switch(choix)
        {
        case 1 :
            printf("Entrer le numero de l'element : ");
            scanf("%d", &num);
            if (num > dernier)
                printf("Overflow : depassemenent de capacité....\n\n");
            else
                printf("element %d est de  : %d \n\n", num, element[num]);


            break;
        case 2 :
            printf("\n");
            printf("les nombres pairs : \n");
            for (i = 0; i <= dernier; i++)
            {
                if (element[i] % 2 == 0)
                    printf("%d ", element[i]);
            }
            printf("\n");
            printf("\n");
            break;
        case 3 :
            printf("\n");
            somme = 0;
            for (i = 0; i <= dernier; i++)
            {
                somme = somme + element[i];
            }
            printf("La somme des elements est : &d \n\n", somme);
            break;
        case 4 :
            max = element[0];
            min = element[0];
            for (i = 1; i <= dernier; i++)
            {
                if (element[i] > max)
                    max = element[i];
                if (element[i] < min)
                    min = element[i];
            }
            printf("La valeur min du tableau est : &d \n\n", min);
            printf("La valeur max du tableau est : &d \n\n", max);
            break;
        case 5 :
            if (dernier == 99)
            {
                printf("Overflow : le tableau est plein \n\n");
            }
            else
            {
                printf("Entrer la valeur a ajouter : ");
                scanf("%d", &num);
                dernier = dernier + 1;
                element[dernier] = num;
                printf("La valeur %d a ete ajoutee a la place %d \n\n", num, dernier);
            }
            break;
        case 6:
            printf("Les nombres premiers : ");
            for (i = 0; i <= dernier; i++)
            {
                premier = 1;

                if (element[i] < 2)
                {
                    premier = 0;
                }

                for (d = 2; d < element[i]; d++)
                {
                    if (element[i] % d == 0)
                    {
                        premier = 0;
                    }
                }

                if (premier == 1)
                {
                    printf("%d ", element[i]);
                }
            }
            printf("\n\n");
            break;
        case 7 :
            printf("Entrer la premiere place : ");
            scanf("%d", &a);
            printf("Entrer la deuxieme place : ");
            scanf("%d", &b);

            if (a > dernier)
                printf("Overflow : depassement de capacite....\n\n");
            else if (b > dernier)
                printf("Overflow : depassement de capacite....\n\n");
            else
            {
                temp = element[a];
                element[a] = element[b];
                element[b] = temp;
                printf("Inversion faite \n\n");
            }
            break;
        case 8 :
            break;
        case 9 :
            for(int i = 0; i <= dernier ; i++)
                printf("element %d est de  : %d \n", i, element[i]);
            break;
        case 10 :
                    printf("Merci de votre visite...\n");
            break;
        default :
                    printf("Erreur de saisie\n");
            break;
        }
    }
    return 0;
}
