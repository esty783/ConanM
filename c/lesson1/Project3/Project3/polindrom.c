#include <stdio.h>
int isPolindrom(unsigned char x) {
		int mask = 0;
		for (int i = 0; i < sizeof(char) *8/2; i++)
		{
			mask += x & 1;
			mask <<= 1;
			x >>= 1;
		}
		return (x == (mask >> 1));
	}
void main() {	
printf("%d\n", isPolindrom(3));
printf("%d\n", isPolindrom(-127));
printf("%d\n", isPolindrom(0xdb));
printf("%d\n", isPolindrom(-90));
printf("%d\n", isPolindrom(0xc3));
}