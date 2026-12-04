#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

int main() {

	char mdate[32], moich[32];
	int jour = 0, mois = 0, annee = 0, index = 0, expo = 0;
	int longueur;
	printf("Entrer une date sous forme AAAA/MM/JJ : \n");
	scanf("%s", mdate);
	//traitement

	longueur = strlen(mdate) - 1;
	while (mdate[longueur] != '/') {
		jour = jour + (mdate[longueur] - 48) * pow(10, expo);
		expo++;
		longueur--;
	}
	printf("jour : %d\n", jour);

	longueur--;
	expo = 0;

	while (mdate[longueur] != '/') {
		mois = mois + (mdate[longueur] - 48) * pow(10, expo);
		expo++;
		longueur--;
	}
	printf("mois : %d\n", mois);

	longueur--;
	expo = 0;

	while (longueur >= 0) {
		annee = annee + (mdate[longueur] - 48) * pow(10, expo);
		expo++;
		longueur--;
	}
	printf("annee : %d\n", annee);

	switch (mois) {
	case 1 :
		strcpy(moich, "janvier");
			break;
	case 2 :
		strcpy(moich, "février");
			break;
	case 3:
		strcpy(moich, "mars");
			break;
	case 4:
		strcpy(moich, "avril");
			break;
	case 5:
		strcpy(moich, "mai");
			break;
	case 6:
		strcpy(moich, "juin");
			break;
	case 7:
		strcpy(moich, "juillet");
			break;
	case 8:
		strcpy(moich, "aout");
			break;
	case 9:
		strcpy(moich, "septembre");
			break;
	case 10:
		strcpy(moich, "octobre");
			break;
	case 11:
		strcpy(moich, "novembre");
			break;
	case 12:
		strcpy(moich, "decembre");
			break;
	default:
		strcpy(moich, "???");
		break;
	}

	//résultat
	printf("Nous sommes le %d %s %d\n", jour, moich, annee);

	return 0;
}
