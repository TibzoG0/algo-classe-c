#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>

int main() {

	int T, N, i;

	printf("Quelle table ? ");
	scanf("%d", &T);

	printf("Jusqu'a combien (N) ? ");
	scanf("%d", &N);

	i = 1;
	while (i <= N) {
		printf("%d x %d = %d\n", T, i, T * i);
		i++;
	}

	return 0;
}
