#include <stdio.h>
#include <stdlib.h>
#include <math.h>

int main()
{

    double x, y,z,w;
    double angle, angle2;

    x = 0.5;
    y = -0.5;
    z =64;
    w = 100;


    angle = 45.0;
    angle2 = 90.0;         /* 45 degree */
    angle *= 3.141593 / 180.0;    /* convertir en radians angle = angle * 3.141593 / 180.0*/
    angle2*= M_PI /180.0;//M_PI représente le nombre PI dans math.h

    // quelques fonctions trigo
    printf("Le sinus de 45 degres est : %f.\n", sin(angle));
    printf("Le cosinus de 45 degres est : %f.\n", cos(angle));
    printf("Le tangeante de 45 degres est : %f.\n", tan(angle));
    printf("Le arcosinus de x en degre est : %f.\n", acos(x)*180/M_PI);
    printf("Le arcsinus de y en degre est : %f.\n", asin(y)*180/M_PI);

   // quelques fonctions arithmetiques
   printf("La valeur 64 au cube est : %7.0f\n", pow(z ,3));
   printf("La racine carre de 64 est : %2.0f\n", sqrt(z));

    // quelques fonctions statistiques
   printf( "La valeur la plus petite est : %g\n", fmin( x, y ) );
   printf( "La valeur la plus grande est : %g\n", fmax( x, y ) );
   printf( "La valeur absolu de z-w : %g\n", abs(z-w));// renvoie toujours un résultat positif
   printf( "L'arrondi superieur vaut : %g\n", ceil( x ) );
   printf( "L'arrondi inférieur vaut : %g\n", floor( x ) );
   printf( "Valeur de M_PI : %g\n", M_PI );


   //quelques fonctions mathematiques
    printf( "exp(1) == %lf\n", exp(1) );
    printf( "log(1) == %g\n", log(1) );

    printf("Hello world!\n");
    return 0;
}
