#include <stdio.h>
#include <stdlib.h>

int main()
{
    // déclaration des variables
    int e1,e2,e3;
    float fl1, fl2, fl3;
    int reste;// reste de la division

    e1= 32/10;// e1 est égal à 3. division euclidiènne. le résultat est affecté dans un entier
    fl1= 32/10;// fl1 est égal 3.2. le résultat est affecté dans un entier
    reste = 32 % 10; // modulo : c'est le reste de la division euclidienne = 2
    e2= 32.0/10; // e2 est égal à 3
    fl2= 32.0/10; // fl2 est égal à 3.2
    e3= 32/10.0; // e3 est égal à 3
    fl3= 32/10.0;// fl3 est égal à 3.2

   printf("La division euclidienne de 32/10 donne: %d\n", e1);
   printf("La division decimale de 32/10 est : %f\n", fl1);
   printf("La division euclidienne de 32.0/10 est : %d\n", e2);
   printf("La division decimale de 32.0/10 est : %f\n", fl2);
   printf("La division entiere de 32/10.0 est : %d\n", e3);
   printf("La division decimale de of 32/10.0 est : %5.2f\n", fl3);
    printf("Le reste est egale a %d \n", reste);
    printf("La partie entiere est egale a : %d\n", e1);



    printf("Hello world!\n");
    return 0;
}
