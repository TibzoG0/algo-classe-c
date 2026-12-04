#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main() {

    int nombre;
    int max = -1, min = 20;
    int nbMax = 0, nbMin = 0;

    printf("Entrez une note (-1 pour finir) : ");
    scanf("%d", &nombre);

    while (nombre >= 0)
    {
        if (nombre > 20)
            printf("Note invalide (0 a 20).\n");
        else
        {
            if (nombre > max)        
            {
                max = nombre;
                nbMax = 1;
            }
            else if (nombre == max)  
                nbMax++;


            if (nombre < min)     
            {
                min = nombre;
                nbMin = 1;
            }
            else if (nombre == min)
                nbMin++;
        }

        printf("Entrez une note (-1 pour finir) : ");
        scanf("%d", &nombre);
    }

    if (nbMax == 0) {
        printf("Aucune note saisie \n");
    }
    else {
        printf("Note maximale : %d attribuee %d fois \n", max, nbMax);
        printf("Note minimale : %d attribuee %d fois \n", min, nbMin);
    }

	return 0;
}
