#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
#include <math.h>

int main() {
	int nmb, n, somme;
	double resultat = 1.00;

	do {
		printf("Tape 1 : La factorielle d'un nombre \n");
		printf("Tape 2 : La somme de la suite d'un nombre de 0 a ce nombre  \n");
		printf("Tape 3 : La somme de la suite des nombres pairs de 2 a ce nombre \n");
		printf("Tape 4 : Pour Quitter \n");
		scanf("%d", &nmb);

		switch (nmb) {
		case 1:
			printf("Tape un nombre... \n");
			scanf("%d", &n);

			if (n < 0 || n > 170) {
				printf("Impossible : entre 0 et 170\n");
			}
			else {
				resultat = 1;
				for (int i = 2; i <= n; i++)
					resultat *= i;
				printf("La factorielle de %d est %.0lf\n", n, resultat);
			}
			break;
		case 2:
			printf("Tape un nombre :\n");
			scanf("%d", &n);

			somme = 0;
			for (int i = 1; i <= n; i++)
				somme += i;

			printf("La somme de 0 a %d est %d\n", n, somme);
			break;
		case 3:
			printf("Tape un nombre... \n");
			scanf("%d", &n);

			somme = 0;
			for (int i = 2; i <= n; i += 2)
				somme += i;

			printf("La somme des nombres pairs de 2 a %d est %d\n", n, somme);
			break;
		case 4:
			printf("Au revoir... \n");
			break;
		default:
			printf("\nIl faut choisir entre 1 et 4 !\n\n");
			break;
		}

	} while (nmb != 4);

	return 0;


}
