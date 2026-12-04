#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <math.h>
#include <string.h>

int main() {

	float nmb1, nmb2, resultat, r;
	char calc;
	r = 0;

	printf("Entrer le 1er nombre : \n");
	scanf(" %f", &nmb1);
	printf("Entrer le 2eme nombre : \n");
	scanf(" %f", &nmb2);

	//l'espace dans " %c" vide le buffer clavier
	//avec un switch on vérifie si c'est un + ou - etc.
	do {
		printf("Entrer l'operateur (+, -, * ou /) : \n");
		scanf(" %c", &calc);
		switch (calc) {
		case '+':
			resultat = nmb1 + nmb2;
			r = 1;
			break;

		case '/':
			if (nmb2 == 0) {
				printf("Erreur : division par 0 impossible\n");
				return 1;
			}
			resultat = nmb1 / nmb2;
			r = 1;
			break;

		case '-':
			resultat = nmb1 - nmb2;
			r = 1;
			break;

		case '*':
			resultat = nmb1 * nmb2;
			r = 1;
			break;

		default:
			printf("Erreur : operateur inconnu, recommencez\n");
			break;
		}
	} while (r == 0);

	printf("%5.2f %c %5.2f = %5.2f\n", nmb1, calc, nmb2, resultat);
	return 0;
}
