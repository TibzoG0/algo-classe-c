#define _CRT_SECURE_NO_WARNINGS
#define _USE_MATH_DEFINES
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main()
{
    float poids, taille, imc;
    printf("Saisir le poids en kg: ");
    scanf("%f", &poids);
    printf("Saisir la taille en metre : ");
    scanf("%f", &taille);

    imc = poids / pow(taille, 2);
    printf("Votre IMC est de %.1f\n", imc);

    if (imc < 18.5)
        printf("Maigre... Il faut consulter \n");
    if (imc >= 18.5 && imc < 25)
        printf("Normal... bravo \n");
    if (imc >= 25 && imc < 30)
        printf("Surpoids... fais gaffe \n");
    if (imc >= 30 && imc < 35)
        printf("Obesite modere... Oula Oula \n");
    if (imc >= 35 && imc < 40)
        printf("Obesite severe...Il faut faire quelque chose... \n");
    if (imc >= 40)
        printf("Obesite massive...je ne sais plus quoi dire... \n");

    return 0;
}
