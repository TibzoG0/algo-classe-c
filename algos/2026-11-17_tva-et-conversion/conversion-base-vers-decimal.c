#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
int main()
{
    int base, longueur, resaisir, decimal= 0,exposant=0;
    char valeur[32];
    printf("Entrer la base :");
    scanf("%d", &base);
    longueur = strlen(valeur)-1;

    do{
        resaisir = 0;
            printf("Entrer la valeur a convertir :");
            scanf("%s", valeur);
            longueur = strlen(valeur)-1;
            while(longueur>=0)
            {
                if((valeur[longueur]-48)>= base)
                    resaisir = 1;
              longueur--;
            }
    }while(resaisir == 1);
    longueur = strlen(valeur)-1;

      while(longueur>=0)
            {
            decimal =decimal + (valeur[longueur]-48)*pow(base,exposant);
            exposant++;
            longueur--;
            }
      printf("La valeur decimal est : %d\n",decimal);

    printf("Hello world!\n");
    return 0;
}
