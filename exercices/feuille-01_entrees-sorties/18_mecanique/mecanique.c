#define _CRT_SECURE_NO_WARNINGS
#define _USE_MATH_DEFINES
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main() {
    float longueur, largeur, a, d1, d2, ep, d;
    float surf, vol, poi;

    printf("Longueur : ");
    scanf("%f", &longueur);
    printf("Largeur : ");
    scanf("%f", &largeur);
    printf("Angle : ");
    scanf("%f", &a);
    printf("Diametre trou 1 : ");
    scanf("%f", &d1);
    printf("Diametre trou 2 : ");
    scanf("%f", &d2);
    printf("Epaisseur : ");
    scanf("%f", &ep);
    printf("Densite : ");
    scanf("%f", &d);

    surf = (longueur * largeur) - ((largeur / tan(a * 3.14159 / 180.0) * largeur) / 2);
    surf = surf - (3.14159 * (d1 / 2) * (d1 / 2)) - (3.14159 * (d2 / 2) * (d2 / 2));

    vol = surf * ep;
    poi = vol * d;

    printf("Poids de la piece = %f\n", poi);

    return 0;
}
