#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main()
{
	int a, b, c, tempo;
	printf("Entrer la valeur de a :");
	scanf("%d", &a);
	printf("Entrer la valeur de b :");
	scanf("%d", &b);

	//Premiere solution : avec un si / sinon
	if (a > b)
	{
		c = a - b;
	}
	else
	{
		c = b - a;
	}
	printf("c dans la premiere solution : %d\n", c);
	//Deuxieme solution : on echange a et b (swap) si besoin

	if (b > a)
	{
		tempo = a;
		a = b;
		b = tempo;
	}
	c = a - b;
	printf("c dans la deuxieme solution : %d\n", c);

	return 0;
}
