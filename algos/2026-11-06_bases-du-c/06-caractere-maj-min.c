#include <stdio.h>
#include <stdlib.h>

int main()
{
    char cara;
    int quelconque = 1;
    printf("Entrer la valeur de cara : ");
    scanf("%c",&cara);
    if(cara >= 'A' && cara <='Z')
            {
                printf("Le caractere est une majuscule\n");
                quelconque = 0;
            }
    if(cara >= 'a' && cara <='z')
            {
                printf("Le caractere est une minuscule\n");
                quelconque = 0;
            }
    if(quelconque == 1)
            {
                printf("Le caractere est quelconque\n");
            }
    printf("Hello world!\n");
    return 0;
}
