#include <stdio.h>
#include <stdlib.h>

int main()
{
    float table, rang;
    do
    {
        printf("Entrer la valeur d'une table de 1 a 15 : ");
        scanf("%f",&table);// initialisation
    }while( table < 1   && table > 15);

    do
    {
        printf("Entrer le rang final : ");
        scanf("%f",&rang);// initialisation
    }while( rang < 1 && rang > 15);

    for(int i = 1 ; i <= rang;i++)
    {
        printf("%1.1f * %d = %1.1f\n", table, i, table * i);
    }


    printf("Hello world!\n");
    return 0;
}
