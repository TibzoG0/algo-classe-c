#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>

int main() {

	int nombre;

	do {
		printf("Entrez un nombre entre 1 et 10 : ");
		scanf("%d", &nombre);
	} while (nombre < 1 || nombre > 10);

	printf("Vous avez entre %d\n", nombre);

	return 0;
}
