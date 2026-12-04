#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>

int main()
{
	int tab[10] = { 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 };
	int debut = 0, fin = 9, milieu;
	int cherche, trouve = 0, coups = 0;

	printf("Quel nombre cherches-tu ? ");
	scanf("%d", &cherche);

	while (debut <= fin && trouve == 0) {
		milieu = (debut + fin) / 2;
		coups++;
		printf("Coup %d : on regarde la case %d qui vaut %d\n", coups, milieu, tab[milieu]);

		if (tab[milieu] == cherche) {
			trouve = 1;
		}
		else if (tab[milieu] < cherche) {
			debut = milieu + 1;
		}
		else {
			fin = milieu - 1;
		}
	}

	if (trouve == 1)
		printf("Trouve a la case %d en %d coups !\n", milieu, coups);
	else
		printf("%d n'est pas dans le tableau.\n", cherche);

	return 0;
}
