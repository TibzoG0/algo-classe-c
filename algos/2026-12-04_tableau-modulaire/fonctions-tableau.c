#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include "tableau3.h"

void swapper(int x , int y , int element[])
{
    int tempo;
    tempo = element[x];
    element[x]=element[y];
    element[y]=tempo;
}

void init(int element[], int *dernier)
{
    srand(time(NULL));
    for(int i = 0; i<=49;i++)
    {
      element[i]= (rand()%1000)+1;
      *dernier = i;
    }
}
void trier(int element[] , int dernier)
{
    for(int i = 0; i<= dernier-1; i++)
    {
        for(int j = i+1; j<=dernier; j++ )
        {
            if(element[i] > element[j])
            {
                swapper(i, j, element);
            }
        }
    }


}
void lister(int element[] , int dernier)
{
    for(int i = 0; i<=dernier;i++)
    {
      printf("element %d : %d \n",i,element[i]);

    }
}
void afficheelem(int element[] , int dernier)
{
    int indice;
    printf("Entrer indice d'un element : ");
    scanf("%d", &indice);
    if( indice > dernier)
    {
        printf("Overflow\n\n");
    }
    else
    {
        printf("element %d : %d \n\n",indice,element[indice]);
    }
}
void inserer(int valeur, int element[],int *dernier)
{
    int index = 0;
    while(valeur > element[index])
    {
        index++;
    }
    *dernier = *dernier + 1;
    for(int i = *dernier; i >= index; i--)
    {
        element[*dernier]=element[*dernier-1];
    }
    element[index]= valeur;
}

void supprimer(int indice,int element[],int *dernier)
{
    for(int i = indice; i <= *dernier; i++)
        element[i]= element[i+1];
    *dernier = *dernier - 1;
}
int cherche(int valeur, int element[], int dernier)
{
    int index = 0;
    while(valeur != element[index] && index <= dernier)
    {
        index++;
    }
    if(index > dernier)
        index = -1;
    return(index);
}

int recherchedico(int tableau[], int valeur,int dernier)
{

  int milieu;
  int debut = 0;
  int fin = dernier;
  milieu = (fin - debut)/2;
  while( debut != fin && debut != fin -1)
  {
      if( valeur >= tableau[milieu])
          {
              debut = milieu ;
              milieu = ((fin - debut)/2)+milieu;
          }
      else
          {
          fin = milieu;
          milieu = ((fin - debut)/2)+debut;
          };

  }
    if(tableau[milieu]!=valeur)
        milieu = -1;

  return(milieu);
}

