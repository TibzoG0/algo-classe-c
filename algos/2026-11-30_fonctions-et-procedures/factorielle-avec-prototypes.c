#include <stdio.h>
#include <stdlib.h>

/*  prototypes des fonction et procédures */
int factorielle(int n);
void sommesuite();
void sommepair(int nbre);
void sommeimpair(int nbre);

/***********************************************************/
int main()
{
int choix = 0;
    int nbre, nbre2 ,resultat;

    while(choix != 6)
    {
        printf("Factorielle avec une fonction : taper 1 \n");
        printf("Procèdure simple pour somme suite: taper 2 \n");
        printf("Procèdure sans Passage de parametre pour somme suite pair : taper 3 \n");
        printf("Procèdure Passage de parametre pour somme suite impair : taper 4 \n");
        printf("Fonction pour le calcul de proba : taper 5 \n");
        printf("Pour quitter : taper 6 \n");
        printf("Entrer votre choix : ");
        scanf("%d", &choix);
        switch(choix)
        {
        case 1 :
                printf("Entrer le nombre : ");
                scanf("%d", &nbre);
                resultat = factorielle(nbre);// c'est une fonction
                printf("Le resultat de %d factorielle est : %d\n\n", nbre, resultat);
            break;
        case 2 :
                sommesuite();
            break;
        case 3 :
                printf("Entrer le nombre : ");
                scanf("%d", &nbre);
                sommepair(nbre);
            break;
        case 4 :
                printf("Entrer le nombre : ");
                scanf("%d", &nbre);
                sommeimpair(nbre);
            break;
        case 5 :
                printf("Entrer le nombre d'elements: ");
                scanf("%d", &nbre);
                printf("Entrer le nombre d'elements gagnants: ");
                scanf("%d", &nbre2);
                resultat = factorielle(nbre)/(factorielle(nbre-nbre2)*factorielle(nbre2));
                printf("La proba de gagner est de 1/%d\n\n",resultat);
            break;

        case 6 :
              printf("Merci de votre viste...");
            break;
        }
    }
    return 0;
}
/*********************************************************/
int factorielle(int n)
{
  int res = 1;
    for(int i = 1; i<= n; i++)
    {
        res =res * i;
    }
  return res;
}
void sommesuite()
{
    int nbre , resultat=0;

        printf("Entrer le nombre : ");
        scanf("%d", &nbre);
        for(int i = 0; i<= nbre; i++)
        {
            resultat =resultat + i;
        }

        printf("Le resultat de somme suite de %d  est : %d\n\n", nbre, resultat);
}
void sommepair(int nbre)
{
    int  resultat=0;

        for(int i = 0; i<= nbre; i++)
        {
            if(i % 2 == 0)
            resultat =resultat + i;
        }

        printf("Le resultat de somme suite pair de %d  est : %d\n\n", nbre, resultat);
}
void sommeimpair(int nbre)
{
    int  resultat=0;

        for(int i = 0; i<= nbre; i++)
        {
            if(i % 2 != 0)
            resultat =resultat + i;
        }

        printf("Le resultat de somme suite impair de %d  est : %d\n\n", nbre, resultat);
}
