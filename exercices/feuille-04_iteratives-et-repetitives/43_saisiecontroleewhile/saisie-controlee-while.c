#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main() {

	int nombre;

	printf("Entrez un nombre entre 1 et 10 : ");
	scanf("%d", &nombre);

	while (nombre < 1 || nombre > 10) {
		printf("Entrez un nombre : ");
		scanf("%d", &nombre);
	}

	printf("Vous avez entre %d\n", nombre);

	return 0;
}
