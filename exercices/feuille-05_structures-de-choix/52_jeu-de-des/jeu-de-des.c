#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {

	srand(time(NULL));
	for (int tirage = 1; tirage <= 3; tirage++) {
		int de = rand() % 6 + 1;

		printf("Tirage %d :\n", tirage);
		printf(" _______\n");

		switch (de) {
		case 1:
			printf("|       |\n");
			printf("|   o   |\n");
			printf("|       |\n");
			break;
		case 2:
			printf("|o      |\n");
			printf("|       |\n");
			printf("|      o|\n");
			break;
		case 3:
			printf("|o      |\n");
			printf("|   o   |\n");
			printf("|      o|\n");
			break;
		case 4:
			printf("|o     o|\n");
			printf("|       |\n");
			printf("|o     o|\n");
			break;
		case 5:
			printf("|o     o|\n");
			printf("|   o   |\n");
			printf("|o     o|\n");
			break;
		case 6:
			printf("|o     o|\n");
			printf("|o     o|\n");
			printf("|o     o|\n");
			break;
		}

		printf("|_______|\n");
		printf("\n");
	}

	return 0;
}
