#include <stdio.h>
#include <stdlib.h>

int main()
{
    // commentaires
    // déclarations de variables
    int in1, in2;//entier court 4 octets
    long lo;//entier long 4 octets
    float fl;// réel 4 octets 7dec après la virgule
    double dou;// réel 8 octets 15 dec après la virgule

    char cara1; // un caractère codé sur un octet
    char cara2;

    char chaine[30];// tableau de caractère chaine de caractère
    char *chaine2;// pointeur

    int booleen; //on utilise un int égal à 0 ou 1 pour les booléens

    // initialisation des variables
    in1 = 65;// initialisation par affectation
    in2 = 66;// ce n'est pas une égalité
    // affectation : ranger une valeur dans une données =
    cara1='A';// les caractères sont délimités par
    cara2='B';// des simples cotes (touche 4)
    // dans un printf on est obligé de formater les sorties
    // %c = type char
    // %d ou %i = type entier
    // \n force le retour à la ligne CR retour chariot code ascii 13
    printf("le caractere cara1 est egal a : %c \n", cara1);
    printf("le caractere cara2 est egal a : %c \n", cara2);
    printf("le caractere (ascii) qui correspond a c1 est egal a : %d \n", cara1);
    printf("le caractere (ascii) qui correspond a c2 est egal a : %d \n", cara2);
    printf("la tailled de cara2 est egal a : %d  octet(s)\n", sizeof(cara2));

    printf("le nombre in1 est egal a : %d \n", in1);
    printf("le nombre in2 est egal a : %d \n", in2);
    printf("le caractere  qui correspond a in1 est egal a : %c \n", in1);
    printf("le caractere qui correspond a in2 est egal a : %c \n", in2);
    printf("la taille de in2 est egal a : %d  octet(s)\n", sizeof(in2));

    lo = 100;
    printf("la taille de lo est egal a : %d  octet(s)\n", sizeof(lo));

    // incrémentation
    in1++; //in1=in1+1
    //décrémentation
    in2--; //in2=in2-1

    // traitement aritmétique sur un caractère
    cara1 = cara1 + 3;// elle rajoute 3 au registre qui contient 65
    // le registre va contenir 68. Mais 68 c'est code ascii de D
    printf("le caractere cara1 est maintenant egal a : %c \n", cara1);

    printf("Hello world!\n");
    return 0;
}
