#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>

void swapper(int x, int y, int tab[])
{
    int tempo;
    tempo = tab[x];
    tab[x]=tab[y];
    tab[y]= tempo;
}

int main()
{
    srand(time(NULL));
    int choix, dernier = 0, num, somme, maxi, mini,premier;
    int element[100],index1,index2;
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
                printf("Element %d est de  : %d \n\n", num, element[num]);
            break;
        case 2 :
            for(int j = 0; j <= dernier; j++)
            {
                if(element[j] % 2 == 0)
                {
                    printf("element %d est pair : %d\n", j, element[j]);
                }

            }


            break;
        case 3 :
            somme = 0;
            for(int j = 0; j <= dernier; j++)
            {
                somme = somme + element[j];

            }
            printf("La somme des elements est : %d\n\n",somme);

            break;
        case 4 :

            maxi = 0;
            mini = 1001;
            for(int j = 0; j <= dernier; j++)
            {
                 if(element[j]>maxi)
                    {
                        maxi=element[j];
                    }
                 if(element[j]<mini)
                    {
                        mini=element[j];
                    }
            }


            printf("le nombre max sont : %d\n\n",maxi);
            printf("le nombre min sont : %d\n\n",mini);
            break;
        case 5 :
            dernier = dernier +1;
            printf("saisir un element : ");
            scanf ("%d", &maxi);
            element[dernier]=maxi;
            break;
        case 6 :
            for(int i = 0; i <= dernier; i++)
            {
                premier = 1;
                for(int j=2 ; j < element[i];j++)
                {
                    if(element[i]%j == 0)
                        premier = 0;
                }
                if(premier == 1)
                    printf("element %d est %d est un nbre premier \n", i, element[i]);
            }
            break;
        case 7 :
            printf("Entrer la place du premier element : ");
            scanf("%d", &index1);
            printf("Entrer la place du deuxieme element : ");
            scanf("%d", &index2);
            printf("valeur AVANT swap de element %d : %d\n",index1, element[index1]);
            printf("valeur AVANT swap de element %d : %d\n",index2, element[index2]);
                swapper(index1,index2, element);
            printf("valeur apres swap de element %d : %d\n",index1, element[index1]);
            printf("valeur apres swap de element %d : %d\n\n",index2, element[index2]);

            break;
        case 8 :

            for(int i= 0; i <= dernier-1;i++)
            {
                for(int j = i+1; j<=dernier; j++)
                {
                    if(element[i]> element[j])
                    {
                        swapper(i,j, element);
                    }
                }
            }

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
