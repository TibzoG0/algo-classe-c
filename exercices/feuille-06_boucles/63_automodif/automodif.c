#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>

int main() {

	int nmb;

	printf("Entrer le nombre :\n");
	scanf("%d", &nmb);

	for (int ligne = 10; ligne <= nmb * 10; ligne += 10)
	{
		for (int colonne = 0; colonne <= 5; colonne++)
		{
			printf("%d ", ligne + colonne);
		}
		printf("\n");
	}

	return 0;
}
