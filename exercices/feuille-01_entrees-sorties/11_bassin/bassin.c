#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float diam, deb, debfui;
    float rayon, vol_m3, vol_litres;
    float debit_net, temps_total;

    int t_sec;
    int heures, minutes, secondes, reste;

    printf("Entrer le diametre du bassin en metres : ");
    scanf("%f", &diam);

    printf("Entrer le debit de remplissage en L/s : ");
    scanf("%f", &deb);

    printf("Entrer le debit de fuite en L/s : ");
    scanf("%f", &debfui);

    rayon = diam / 2.0f;
    // (4/3 * PI * R^3) divisé par 2 pour une demi-sphère pour le calcul
    vol_m3 = ((4.0f / 3.0f) * 3.14159f * rayon * rayon * rayon) / 2.0f;
    vol_litres = vol_m3 * 1000.0f;

    // calcul du temps
    debit_net = deb - debfui;
    if (debit_net <= 0) {
        printf("Le bassin ne se remplira jamais : la fuite est trop forte\n");
        return 1;
    }
    temps_total = vol_litres / debit_net;

    // on decoupe en h / m / s (conversion en entier requise pour le modulo %)
    t_sec = (int)temps_total;
    heures = t_sec / 3600;
    reste = t_sec % 3600;
    minutes = reste / 60;
    secondes = reste % 60;

    // On affiche le résultat du temps pour remplir le bassin en heure et en minutes et en secondes
    printf("Temps pour remplir le bassin avec de l'eau : %dh %dm %ds\n", heures, minutes, secondes);

    return 0;
}
