#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
int main()
{
    char binaire1[32],binaire2[32],binaire3[32];
    int longueur, tempo, retenu = 0;

        printf("Entrer le nombre binaire 1 : ");
        scanf("%s", binaire1);
        printf("Entrer le nombre binaire 2 : ");
        scanf("%s", binaire2);

        longueur = strlen(binaire1)-1;
        binaire3[strlen(binaire1)]= '\0';

        while(longueur >=0)
        {
            tempo = (binaire1[longueur]-48)+(binaire2[longueur]-48)+retenu;
            retenu = 0;
            if(tempo == 2)
            {
                tempo = 0;
                retenu = 1;
            }
            if(tempo == 3)
            {
                tempo = 1;
                retenu = 1;
            }
            binaire3[longueur]= tempo + 48;
            longueur--;
        }
    printf("Binaire 2 : %s", binaire3);
    return 0;
}
