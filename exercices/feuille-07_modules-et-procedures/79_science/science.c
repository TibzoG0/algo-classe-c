#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include "science.h"

int main(void) {
    float co, ca, resultat, hypot, milles;
    int x1, y1, x2, y2, sec, dist_m;
    int choix = 0;
    hypot = 0;
    resultat = 0;

    while (choix != 5) {
        printf("Valeur de l'hypo taper 1 : \n");
        printf("Distance entre deux points dans un repere orthonorme taper 2 : \n");
        printf("Distance qui separe le point d'impact d'un eclair taper 3 : \n");
        printf("Calcul d'une distance saisie en milles marin en km taper 4 : \n");
        printf("Quitter taper 5 : \n");
        scanf("%d", &choix);

        switch (choix) {
        case 1: {
            hypot = 0;
            printf("Saisir la valeur du co :\n");
            scanf("%f", &co);
            printf("Cote adjacent de ca :\n");
            scanf("%f", &ca);

            hypo(co, ca, &hypot);
            printf("La valeur est de %6.2f \n\n", hypot);
            break;
        }
        case 2: {
            resultat = 0;
            printf("Saisir X1 :\n");
            scanf("%d", &x1);
            printf("Saisir Y1 :\n");
            scanf("%d", &y1);
            printf("Saisir X2 :\n");
            scanf("%d", &x2);
            printf("Saisir Y2 :\n");
            scanf("%d", &y2);

            distance(x1, y1, x2, y2, &resultat);
            printf("La distance entre les deux points est de %6.2f \n\n", resultat);
            break;
        }
        case 3: {
            dist_m = 0;
            printf("Saisir le nombre de secondes entre l'eclair et le tonnerre :\n");
            scanf("%d", &sec);

            disteclair(sec, &dist_m);
            printf("L'eclair est tombe a %d metres \n\n", dist_m);
            break;
        }
        case 4: {
            printf("Saisir la distance en milles marins :\n");
            scanf("%f", &milles);

            distmille(&milles);
            printf("La distance est de %6.3f km \n\n", milles);
            break;
        }
        case 5: {
            printf("Au revoir\n");
            break;
        }
        default: {
            printf("Choix invalide.\n\n");
            break;
        }
        }
    }

    return 0;
}

void hypo(float co, float ca, float* hypo) {
    *hypo = sqrtf(powf(co, 2) + powf(ca, 2));
}

void distance(int X1, int Y1, int X2, int Y2, float* dist) {
    *dist = sqrtf(powf((float)(X2 - X1), 2) + powf((float)(Y2 - Y1), 2));
}

void disteclair(int sec, int* dist) {
    *dist = sec * 330;
}

void distmille(float* dist) {
    *dist = (*dist * 1852.0f) / 1000.0f;
}
