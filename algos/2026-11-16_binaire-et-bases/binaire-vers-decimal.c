#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
int main()
{
    char binaire[32];
    int longueur, base = 2, decimal = 0,puiss, ok  ;


    do
    {
        ok = 0;
        printf("Entrer le nombre binaire : ");
        scanf("%s", binaire);
        longueur = strlen(binaire)-1;
        while(longueur >=0)
        {
        //(binaire[longueur]-48) -> '1'-48 -> 1
          if((binaire[longueur]-48) > 1 )
          {
              ok = 1;
          }
         longueur--;
        }
    }while (ok == 1) ;


    printf("Nombre binaire saisi : %s \n", binaire);
    longueur = strlen(binaire);
    printf("Longueur de la chaine : %d \n", longueur);
    longueur= longueur -1;
    puiss = 0;
    while(longueur >= 0 ) // condition
    {
        decimal = decimal + (binaire[longueur]-48)*pow(base, puiss);
        puiss++;
        longueur--; //reinitialisation
    } // retour
    printf("Decimal : %d \n", decimal);

    return 0;
}
