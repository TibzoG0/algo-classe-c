#include <stdio.h>
#include <stdlib.h>

int main()
{
    // on parle de casting ou de transtypage
    // par réduction on parle de cast
    // c'est forcer le type d'une variable dans un autre type
    // en python : prix = int(input("entrer le prix"))
    // chaine de caractère forcée en int
    // déclaration
    int x, y ;
    float z;
    //initialisation
    x = 7;
    y = 5;
    z = x / y;
    //traitement
   printf("Valeur de nos variables x = %d, y = %d\n", x, y);
   printf("x / y renvoie : %d\n",  x / y);
   printf("cast de x en flottant : (float)x / y renvoie : %f\n",  (float)x / y);
   printf("Valeur du flottant z = x/y = %f\n", z);

    printf("Hello world!\n");
    return 0;
}
