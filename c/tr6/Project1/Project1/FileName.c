#include <stdio.h>
#include <stdlib.h>
int* func1(int* arr, int size) {
	int count = 0, count2 = 0;
	for (int i = 0; i < size; i++)
	{
		if (arr[i] % 2 == 0) {
			count++;
		}
		else
		{
			count2++;
		}
		int* zugi = calloc(count+1, sizeof(int));
		int* ezugi = calloc(count2+1, sizeof(int));
		for (int i = 0; i < size; i++)
		{
			if (arr[i] % 2 == 0) {
				*zugi = arr[i];
				zugi++;
			}
			else
			{
				*ezugi = arr[i];
				ezugi++;
			}

		}
		*zugi = -1;
		*ezugi = -1;
		zugi - (count + 1);
		ezugi - (count2 + 1);
		return(min(zugi, ezugi));

	}}
	void main()
	{
	 int arr[] = {1,2,3,4,5};
	 int* a=func1(arr, sizeof(arr)*4);
	 int i = 0;
		while(*a!=-1)
	{
		 printf("[%d]", a[i]);
		 i++;
	}
	}
