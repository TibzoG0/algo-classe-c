#include <stdio.h>
#include <stdlib.h>

int main()
{
    float resultat = 1, n ;

    do
    {
        printf("Saisir la valeur du niene element >=1 : ");
        scanf("%f",&n);
    }while( n < 1);


    for(float i = 2 ; i <= n; i++)
    {
            resultat = resultat + 1/i;
    }
    printf("Valeur de résultat : %f\n",resultat);
    return 0;
}
