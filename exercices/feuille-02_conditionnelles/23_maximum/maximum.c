#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    float a, b, c, d;
    float max;

    printf("Entrer nombre 1 : ");
    scanf("%f", &a);
    printf("Entrer nombre 2 : ");
    scanf("%f", &b);
    printf("Entrer nombre 3 : ");
    scanf("%f", &c);
    printf("Entrer nombre 4 : ");
    scanf("%f", &d);

    max = a;

    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    if (d > max) {
        max = d;
    }

    printf("Le maximum sera : %f\n", max);

    return 0;
}
