#include <stdio.h>

char isOdd(char x) {
	return (x & 1);
}
int isNeg(int x) {
	return ((x & 0x80000000) != 0);
}
int isSqure(int x) {
	return ((x - 1 & x) == 0);
}

void main() {
	printf("%d\n", isOdd(5));
	printf("%d\n", isOdd(200));
	printf("%d\n", isNeg(-5));
	printf("%d\n", isNeg(200));
	printf("%d\n", isSqure(16));
	printf("%d\n", isSqure(200));


}