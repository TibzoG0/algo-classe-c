#include <stdio.h>
#include <windows.h>

void Position(int C, int L)
{
	COORD pos;
	pos.X = (SHORT)(C - 1);
	pos.Y = (SHORT)(L - 1);
	SetConsoleCursorPosition(GetStdHandle(STD_OUTPUT_HANDLE), pos);
}

int main()
{
	int C = 1, L = 1;
	int dC = 1, dL = 1;
	int deplacements = 0;
	while (deplacements < 1300) {
		Position(C, L);
		printf("O");
		Sleep(30);
		Position(C, L);
		printf(" ");

		C = C + dC;
		L = L + dL;

		if (C == 1 || C == 110)
			dC = -dC;
		if (L == 1 || L == 24)
			dL = -dL;

		deplacements++;
	}

	return 0;
}
