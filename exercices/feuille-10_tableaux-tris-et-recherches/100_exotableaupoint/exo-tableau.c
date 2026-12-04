#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {

	int tab[100];
	int choix, n, a, b, temp;
	int somme, max, min, trouve, premier;

	srand(time(NULL));
	for (int i = 0; i < 100; i++) {
		tab[i] = rand() % 1000 + 1;
	}

	do {
		printf("\n1 : Afficher le nieme element\n");
		printf("2 : Afficher les nombres pairs\n");
		printf("3 : Afficher la somme des elements\n");
		printf("4 : Afficher la valeur maxi\n");
		printf("5 : Afficher la valeur mini\n");
		printf("6 : Chercher si un nombre existe\n");
		printf("7 : Afficher les nombres premiers\n");
		printf("8 : Inverser deux valeurs\n");
		printf("9 : Quitter\n");
		scanf("%d", &choix);

		switch (choix) {

		case 1:
			printf("Quel element (1 a 100) ? ");
			scanf("%d", &n);
			if (n < 1 || n > 100)
				printf("Position invalide\n");
			else
				printf("L'element %d vaut %d\n", n, tab[n - 1]);
			break;


		case 2:
			printf("Tous les nombres pairs : \n");
			for (int i = 0; i < 100; i++) {
				if (tab[i] % 2 == 0)
					printf("%d ", tab[i]);
			}
			printf("\n");
			break;

		case 3:
			somme = 0;
			for (int i = 0; i < 100; i++)
				somme += tab[i];
			printf("La somme des elements est %d\n", somme);
			break;

		case 4:
			max = tab[0];
			for (int i = 1; i < 100; i++)
				if (tab[i] > max)
					max = tab[i];
			printf("La valeur maxi est %d\n", max);
			break;

		case 5:
			min = tab[0];
			for (int i = 1; i < 100; i++)
				if (tab[i] < min)
					min = tab[i];
			printf("La valeur mini est %d\n", min);
			break;

		case 6:
			printf("Quel nombre cherches-tu ? ");
			scanf("%d", &n);
			trouve = 0;
			for (int i = 0; i < 100; i++)
				if (tab[i] == n)
					trouve = 1;
			if (trouve == 1)
				printf("Vrai : %d est dans le tableau\n", n);
			else
				printf("Faux : %d n'est pas dans le tableau\n", n);
			break;


		case 7:
			printf("Nombres premiers : ");
			for (int i = 0; i < 100; i++) {
				premier = 1;
				if (tab[i] < 2)
					premier = 0;              // 1 n'est pas premier
				for (int d = 2; d < tab[i]; d++) {
					if (tab[i] % d == 0)
						premier = 0;          // un diviseur trouvé
				}
				if (premier == 1)
					printf("%d ", tab[i]);
			}
			printf("\n");
			break;

		case 8:
			printf("Premiere place (1 a 100) : ");
			scanf("%d", &a);
			printf("Deuxieme place (1 a 100) : ");
			scanf("%d", &b);
			if (a < 1 || a > 100 || b < 1 || b > 100) {
				printf("Position invalide\n");
			}
			else {
				temp = tab[a - 1];
				tab[a - 1] = tab[b - 1];
				tab[b - 1] = temp;
				printf("Echange fait : place %d = %d, place %d = %d\n", a, tab[a - 1], b, tab[b - 1]);
			}
			break;

		case 9:
			printf("Au revoir\n");
			break;

		default:
			printf("Choix invalide\n");
			break;
		}

	} while (choix != 9);

	return 0;
}
