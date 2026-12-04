#include <stdio.h>
#include <stdlib.h>
#include <time.h>
int main()
{
    int justeprix, nbrecoup = 1, propo;
    /* initialize random */
    srand (time(NULL));
    /* nombre aleatoie de 1 à 10 */
    justeprix = rand() % 1000 + 1;

    printf("Entrer une proposition : ");
    scanf("%d",&propo);// initialisation

    while (justeprix != propo)
    {

        if( propo > justeprix )
        {
            printf("trop grand...\n");
        }
        else
        {
            if( propo < justeprix)
                {
                     printf("trop petit...\n");
                }
        }

        nbrecoup++;

        printf("Entrer une proposition : ");
        scanf("%d",&propo);// initialisation
    }
    printf("Bravo... Vous avez gagne en  %d ...\n", nbrecoup);

    printf("Hello world!\n");
    return 0;
}
