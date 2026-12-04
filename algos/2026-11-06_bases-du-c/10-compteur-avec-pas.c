#include <stdio.h>
#include <stdlib.h>
#include <math.h>
int main()
{
    int borne1, borne2, pas;
    printf("Saisir la valeur de la borne 1 : ");
    scanf("%d", &borne1);
    printf("Saisir la valeur de la borne 2 : ");
    scanf("%d", &borne2);
    printf("Saisir le pas : ");
    scanf("%d", &pas);
    pas = abs(pas); // j'ai rendu positif valeur absolu
    if(borne1 <= borne2) //je teste pour savoir si borne1 <= borne2
        {
            //si borne1 <= borne2
            while(borne1 <= borne2)
            {
                printf("valeur : %d\n", borne1);
                borne1=borne1 + pas;
            }
        }
    else
        {
            //si borne1 >= borne2
             while(borne1 >= borne2)
            {
                printf("valeur : %d\n", borne1);
                borne1=borne1 - pas; //j'inverse le pas
            }
        }
    return 0;
}
