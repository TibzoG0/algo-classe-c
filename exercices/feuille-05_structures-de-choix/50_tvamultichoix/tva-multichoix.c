#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>

int main() {
	/*prix hors taxe */ float pht, total, taux;
	int quantite, code;


	printf("Ajoute le prix hors taxe :\n");
	scanf("%f", &pht);

	printf("Ajoute la quantite du produit :\n");
	scanf("%d", &quantite);

	do {
		printf("Saisir le code pour la taxe 1,2,3:\n");
		printf("1 : TVA a 5,5 %%\n");
		printf("2 : TVA a 20 %%\n");
		printf("3 : TVA a 33 %%\n");
		scanf("%d", &code);

	} while (code > 3 || code < 1);

	// taux selon le code
	if (code == 1) {
		taux = 0.055;
	}
	else if (code == 2) {
		taux = 0.20;
	}
	else {
		taux = 0.33;
	}

	// total hors taxe
	total = pht * quantite;

	// remise de 20 % si plus de 500 produits de luxe (toujours avant les taxes)
	if (quantite > 500 && code == 3) {
		total = total * 0.80;
	}

	// prix TTC
	total = total * (1 + taux);
	printf("Prix TTC : %.2f euros\n", total);

	return 0;
}
