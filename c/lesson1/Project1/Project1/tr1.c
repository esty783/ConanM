#include <stdio.h> 
void func() {
	for (int i = 0; i <255 ; i++)
	{
		printf("{%d} {%o} {%x} {%c} \n", i, i, i, i);
	}
}
void func2(int x,int y) {
	int temp = x;
	x = y;
	y = temp;

}
void minMaxArr(int* arr, int len, int* min, int* max) {
	for (int i = 0; i < len; i++) {
		if (arr[i] < *min)
			*min = arr[i];
		if (arr[i] > *max)
			*max = arr[i];
	}
}
void main() {
	func();
	int x = 1;
	int y = 2;
	func2(x, y);
	printf("x=%d,y=%d", x, y);

	int min = 0, max = 0;
	int arr[] = { 3,8,-5,7,10,9,100,14,17,0 };
	int len = sizeof(arr) / sizeof(arr[0]);
	minMaxArr(arr, len, &min, &max);
	printf("\nmin=%d,max=%d\n", min, max);
	
}