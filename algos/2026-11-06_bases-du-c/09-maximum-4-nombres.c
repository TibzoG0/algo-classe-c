#include <stdio.h>
#include <stdlib.h>

int main()
{
    int a, b ,c ,d , max1,max2,max;
    printf("Entrer la valeur de a : ");
    scanf("%d",&a);
    printf("Entrer la valeur de b : ");
    scanf("%d",&b);
    printf("Entrer la valeur de c : ");
    scanf("%d",&c);
    printf("Entrer la valeur de d : ");
    scanf("%d",&d);
    if(a > b)
            {
                max1 = a;
            }
        else
            {
                max1 = b;
            }
    if(c > d)
            {
                max2 = c;
            }
        else
            {
                max2 = d;
            }
    if(max1 > max2)
            {
                max = max1;
            }
        else
            {
                max = max2;
            }
    printf("la valeur maxi est : %d\n",max);

    printf("Hello world!\n");
    return 0;
}
