
#include <stdio.h>

int length(char* str) {
	int len = 0;
	while (*str){
		len++;
	    str++;
}
return len;
}

int password(char* pswrd) {
	char* paswordArr = "1234";
	while (*pswrd){
		if(*pswrd !=*paswordArr)
          return 1;
	pswrd++;
 paswordArr++;
	}
	return 0;
}
