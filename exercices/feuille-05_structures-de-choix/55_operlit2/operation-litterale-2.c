#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
#include <math.h>

int main() {

	char chaine[32], calc;
	int nmb1 = 0, nmb2 = 0, expo = 0, longueur;
	float resultat = 0;

	printf("Entrer un calcul comme (123+50) : \n");
	scanf("%s", chaine);

	//traitement
	longueur = strlen(chaine) - 1;

	while (chaine[longueur] >= '0' && chaine[longueur] <= '9') {
		nmb2 = nmb2 + (chaine[longueur] - 48) * pow(10, expo);
		longueur--;
		expo++;
	}
	printf("nmb2 : %d\n", nmb2);

	calc = chaine[longueur];
	printf("operateur : %c\n", calc);
	longueur--;
	expo = 0;

	while (longueur >= 0) {
		nmb1 = nmb1 + (chaine[longueur] - 48) * pow(10, expo);
		longueur--;
		expo++;
	}
	printf("nmb1 : %d\n", nmb1);

	switch (calc) {
	case '+':
		resultat = nmb1 + nmb2;
		break;
	case '-':
		resultat = nmb1 - nmb2;
		break;
	case '*':
		resultat = nmb1 * nmb2;
		break;
	case '/':
		if (nmb2 == 0) {
			printf("Erreur : diviser par 0 est impossible\n");
			return 0;
		}
		resultat = (float)nmb1 / nmb2;
		break;
	default:
		printf("Erreur : l'operation est inconnu\n");
		return 0;
	}

	printf("Cette operation a pour resultat : %d %c %d = %g\n", nmb1, calc, nmb2, resultat);

	return 0;
}
