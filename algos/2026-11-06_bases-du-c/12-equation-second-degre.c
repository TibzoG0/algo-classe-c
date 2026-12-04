#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main()
{
    float  a , b, c, delta, x1, x2 ;

    printf("Entrer a :");
    scanf("%f", &a);
    printf("Entrer b :");
    scanf("%f", &b);
    printf("Entrer c :");
    scanf("%f", &c);

    delta = pow(b,2) -(4*a*c);

    if (delta < 0)
        {
            printf("Pas de solutions\n");
        }
    else
        {
            x1 = (-b-sqrt(delta))/(2*a);
            x2 = (-b+sqrt(delta))/(2*a);
            printf("x1 : %f \n",x1);
            printf("x2 : %f \n",x2);
        }
    printf("Hello world!\n");
    return 0;
}
