#include <stdio.h>
#include <stdlib.h>

int main()
{
    int maxi=0, mini= 20, nbremini=0, nbremaxi=0, nbre;

    do{
        printf("Entrer un nombre : ");
        scanf("%d",&nbre);// initialisation
    }while(nbre > 20);

    while(nbre >=0) //évaluation de la condition
    {
        if(nbre > maxi)
        {
            maxi = nbre;
            nbremaxi = 1;
        }
        else
        {
            if(nbre == maxi)
                {
                    nbremaxi++;
                }
        }

        if(nbre < mini)
        {
            mini = nbre;
            nbremini = 1;
        }
        else
        {
            if(nbre == mini)
            {
                nbremini++;
            }
        }

    do{
        printf("Entrer un nombre : ");
        scanf("%d",&nbre);//reinitialisation
    }while(nbre > 20);
    } //retour
    printf("Le nbre max est : %d\n",maxi);
    printf("Nbre apparition de max est : %d\n",nbremaxi);
    printf("Le nbre min est : %d\n",mini);
    printf("Nbre apparition de mini est : %d\n",nbremini);

    printf("Merci de votre visite...");
    return 0;
}
