#include <stdio.h>
#include <stdlib.h>

int main()
{
    int x, y;
    double z;

    x=7;
    y=25;
    z=25.45;

    printf("x=%d, y=%d, et z= %5.2f\n", x,y,z);

    // en C, les booleens False et True n'existe pas
    //neanmoins, il renvoie 0 pour false et 1 pour true
    // utilisation des operateurs logiques : < > <= >= == !=
    // combinaison d'opérations logiques avec && , || et ! (et, ou , non)
    // un operation loqiue en C renvoie 0 ou 1

    printf(" x => y renvoie le booleen : %d\n",x >=y);
    printf(" x == y renvoie le booleen : %d\n",x==y);
    printf(" x < z renvoie le booleen : %d\n",x  < z);
    printf(" x > z renvoie le booleen : %d\n",x > z);
    printf(" x != y - 18 renvoie le booleen : %d\n",x != y - 18);
    printf(" x + y != z renvoie le booleen : %d\n",x + y != z);

    printf("Hello world!\n");
    return 0;
}
