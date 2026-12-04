#ifndef TABLEAU3_H_INCLUDED
#define TABLEAU3_H_INCLUDED

void init(int element[], int *dernier);
void trier(int element[] , int dernier);
void lister(int element[] , int dernier);
void swapper(int x , int y , int element[]);
void afficheelem(int element[] , int dernier);
void inserer(int valeur, int element[],int *dernier);
void supprimer(int indice,int element[],int *dernier);
int cherche(int valeur, int element[], int dernier);
int  recherchedico(int tableau[], int valeur,int dernier);
#endif // TABLEAU3_H_INCLUDED
