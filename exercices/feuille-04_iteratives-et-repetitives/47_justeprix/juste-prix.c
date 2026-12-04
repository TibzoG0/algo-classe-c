#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main()
{
	int chiffre, prix;
	int coups = 1;
	/* initialize random */
	srand(time(NULL));
	/* nombre aleatoire de 1 a 1000 */
	chiffre = rand() % 1000 + 1;
	/* printf("Le nombre aleatoire est : %i\n", chiffre); */

	printf("Devine le prix : ");
	scanf("%d", &prix);
	while (prix != chiffre) {

		if (prix > chiffre) {
			printf("Trop grand, reessayez\n");
		}
		else if (prix < chiffre) {
			printf("Trop petit, reessayez\n");
		}

		printf("Devine le prix : ");
		scanf("%d", &prix);
		coups++;
	}

	printf("Gagne en %d coups !\n", coups);

	return 0;
}
