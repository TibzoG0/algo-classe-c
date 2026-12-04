#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float poids, cours, gains;

    printf("Entrez le poids d'or recolte : ");
    scanf("%f", &poids);

    printf("Entrez le cours de l'or : ");
    scanf("%f", &cours);

    gains = poids * cours;

    printf("Les gains de la journee sont : %0.2f\n", gains);

    return 0;
}
