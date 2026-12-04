#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void saisie(char *ad)//je ne recommande pas
{
    int i = 0;
    char c;

   c=getchar();
   // fseek(stdin,0,SEEK_END);// vide le buffer
   do {
       if (c != 10)
       {
        ad[i]=c;
        i++;
       }
    } while((c=getchar())!= '\n' ) ;//end of file
    ad[i]='\0';
}

void saisie2(char *ad)
{

    int i = 0;
    char c;

    fseek(stdin,0,SEEK_END);// vider le buffer stdin
    while((c=getchar())!= '\n' && c!=EOF) //end of file
    {
        ad[i]=c;
        i++;
    }

    ad[i]='\0';

}

int saisie3(char *ad, int longueur)
{
    char *positionEntree;
    fseek(stdin,0,SEEK_END);// vide le buffer stdin
    // On lit le texte saisi au clavier
    if (fgets(ad, longueur, stdin) != NULL)  // Pas d'erreur de saisie ?
    {
        positionEntree = strchr(ad, '\n'); // On recherche l'"Entrée"
        if (positionEntree != NULL) // Si on a trouvé le retour à la ligne
        {
            *positionEntree = '\0'; // On remplace ce caractère par \0
        }
        return 1; // On renvoie 1 si la fonction s'est déroulée sans erreur
    }
    else
    {
        return 0; // On renvoie 0 s'il y a eu une erreur
    }
}
int saisienumint()
{
    char nombre[10]="\0";
    int i = 0;
    char c;
    int x;
    rewind(stdin);
    printf("Votre choix : ");

    while((c=getchar())!= '\n' && c!=EOF) //end of file
    {
        //if( c == 46 || (c >= 48 && c <= 57)) pour es flottants
        if( c >= 48 && c <= 57)
        {
            nombre[i]=c;
            i++;
        }
    }

    nombre[i]='\0';

    //printf("Valeur entiere %i \n", (int) atoll(s));
    //     printf("Valeur flottante : %4.2f\n" ,atof(s));
    //    printf("Valeur flottante : %4.8f\n" ,strtof(s, NULL));

    x= (int)atoll(nombre);
    return(x);

  }

float saisienumfloat()
{
    char nombre[10]="\0";
    int i = 0;
    char c;
    float x;
    rewind(stdin);
    printf("Votre choix : ");

    while((c=getchar())!= '\n' && c!=EOF) //end of file
    {
        if( c == 46 || (c >= 48 && c <= 57))

        {
            nombre[i]=c;
            i++;
        }
    }

    nombre[i]='\0';

    //printf("Valeur entiere %i \n", (int) atoll(s));
    //     printf("Valeur flottante : %4.2f\n" ,atof(s));
    //    printf("Valeur flottante : %4.8f\n" ,strtof(s, NULL));

    x= (int)atof(nombre);
    return(x);

  }
