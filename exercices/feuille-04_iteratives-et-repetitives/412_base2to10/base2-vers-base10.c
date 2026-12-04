#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>

int main()
{
	char binaire[33] = "";
	int decimal = 0, puissance = 1;
	int chiffre;
	size_t i, longueur;

	printf("Entrez un nombre binaire : ");
	if (scanf("%32s", binaire) != 1) {
		printf("Erreur de saisie\n");
		return 1;
	}

	longueur = strlen(binaire);

	for (i = longueur; i > 0; i--) {
		chiffre = binaire[i - 1] - '0';
		if (chiffre != 0 && chiffre != 1) {
			printf("Ce n'est pas un nombre binaire\n");
			return 1;
		}
		decimal = decimal + chiffre * puissance;
		puissance = puissance * 2;
	}

	printf("En base 10 : %d\n", decimal);

	return 0;
}
