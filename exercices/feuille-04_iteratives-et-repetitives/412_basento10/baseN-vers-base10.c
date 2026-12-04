#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>

int main()
{
	char nombre[33] = "";
	int base, chiffre, valide;
	int decimal, puissance;
	size_t i, longueur;

	do {
		printf("Entrez la base (2 a 16) : ");
		if (scanf("%d", &base) != 1)
			base = 0;
		while (getchar() != '\n');
		if (base < 2 || base > 16)
			printf("Base invalide, recommencez\n");
	} while (base < 2 || base > 16);

	do {
		valide = 1;
		decimal = 0;
		puissance = 1;

		printf("Entrez un nombre en base %d : ", base);
		if (scanf("%32s", nombre) != 1)
			return 1;

		longueur = strlen(nombre);

		for (i = longueur; i > 0; i--) {
			char c = nombre[i - 1];

			if (c >= '0' && c <= '9')
				chiffre = c - '0';
			else if (c >= 'A' && c <= 'F')
				chiffre = c - 'A' + 10;
			else if (c >= 'a' && c <= 'f')
				chiffre = c - 'a' + 10;
			else
				chiffre = -1;

			if (chiffre < 0 || chiffre >= base) {
				printf("'%c' n'est pas un chiffre valide en base %d, recommencez\n", c, base);
				valide = 0;
				break;
			}

			decimal = decimal + chiffre * puissance;
			puissance = puissance * base;
		}
	} while (valide == 0);

	printf("En base 10 : %d\n", decimal);

	return 0;
}
