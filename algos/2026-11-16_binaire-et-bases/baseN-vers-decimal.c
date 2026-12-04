#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
int main()
{
    char nbre[32];
    int longueur, base, decimal = 0,puiss, ok ;

    do
    {
        ok = 0;
        printf("Entrer le nombre dans la base origine : ");
        scanf("%s", nbre);
        printf("Entrer la base : ");
        scanf("%d", &base);
        longueur = strlen(nbre)-1;

        while(longueur >=0)
        {

        //(binaire[longueur]-48) -> '1'-48 -> 1
          if((nbre[longueur]-48) > base-1 )
          {
              ok = 1;

          }
         longueur--;
        }
    }while (ok == 1) ;


    printf("Nombre binaire saisi : %s \n", nbre);
    longueur = strlen(nbre);
    printf("Longueur de la chaine : %d \n", longueur);
    longueur= longueur -1;
    puiss = 0;
    while(longueur >= 0 ) // condition
    {
        decimal = decimal + (nbre[longueur]-48)*pow(base, puiss);
        puiss++;
        longueur--; //reinitialisation
    } // retour
    printf("Decimal : %d \n", decimal);

    return 0;
}
