#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <math.h>

int main()
{
	int n;
	double debut, fin, dx, b, x;
	double aire = 0;

	printf("n : ");
	scanf("%d", &n);
	printf("b (0 si pas de b) : ");
	scanf("%lf", &b);
	printf("Debut : ");
	scanf("%lf", &debut);
	printf("Fin : ");
	scanf("%lf", &fin);
	printf("dx : ");
	scanf("%lf", &dx);

	if (dx <= 0) {
		printf("dx doit etre positif\n");
		return 1;
	}

	for (x = debut; x < fin; x = x + dx) {
		aire = aire + (pow(x, n) + b) * dx;
	}

	printf("Aire = %f\n", aire);

	return 0;
}
