#include <stdio.h>
#include <stdlib.h>

int main()
{
    float pht, prixunitaire, qte, pttc, tauxtva;
    int choix, erreur;
    choix = 0;
    while(choix != 4)
    {
        erreur = 0;
        printf("Entrer le prix ht unitaire : ");
        scanf("%f", &prixunitaire);
        printf("Entrer la quantite : ");
        scanf("%f", &qte);
        pht = prixunitaire * qte;
        printf("Pour une tva a 5,5%% : taper 1\n ");
        printf("Pour une tva a 20%%  : taper 2\n ");
        printf("Pour une tva a 33%%  : taper 3\n ");
        printf("Pour quitter :         taper 4\n");
        printf("Votre choix : ");
        scanf("%d",&choix);
        switch(choix)
         {
            case 1 :
                tauxtva = 0.055;
                break;
            case 2 :
                tauxtva = 0.20;
                break;
            case 3 :
                tauxtva = 0.33;
                break;
            case 4 :
                erreur = 2;

                break;

            default :
                erreur = 1;
                break;
         }

         switch(erreur)
         {
            case 0 :
                    pttc = pht * (1 + tauxtva);
                    printf("le prix ttc est egal a : %6.2f euros\n", pttc);
                break;
            case 1 :
                    printf("erreur de saisie...\n");
                break;
            case 2 :
                    printf("Merci de votre visite...\n");
                break;
         }

    }



    printf("Hello world!\n");
    return 0;
}
