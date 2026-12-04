#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>

int main()
{
	char nombre[31] = "";
	int valeur[2];
	int bits[32];
	int k, n, chiffre, valide, decimal, puissance, somme;
	size_t i, longueur;

	for (k = 0; k < 2; k++) {
		do {
			valide = 1;
			decimal = 0;
			puissance = 1;
			printf("Entrez le nombre binaire %d : ", k + 1);
			if (scanf("%30s", nombre) != 1)
				return 1;
			longueur = strlen(nombre);
			for (i = longueur; i > 0; i--) {
				chiffre = nombre[i - 1] - '0';
				if (chiffre != 0 && chiffre != 1) {
					printf("Ce n'est pas un nombre binaire, recommencez\n");
					valide = 0;
					break;
				}
				decimal = decimal + chiffre * puissance;
				puissance = puissance * 2;
			}
		} while (valide == 0);
		valeur[k] = decimal;
	}

	somme = valeur[0] + valeur[1];
	printf("Somme en base 10 : %d\n", somme);

	n = 0;
	do {
		bits[n] = somme % 2;
		n = n + 1;
		somme = somme / 2;
	} while (somme > 0);

	printf("Somme en binaire : ");
	for (k = n - 1; k >= 0; k--)
		printf("%d", bits[k]);
	printf("\n");

	return 0;
}
