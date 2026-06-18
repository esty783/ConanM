#include "stdio.h"
#include "stdlib.h"
int main ()
{
	int pid1,pid2;
	pid1=fork();
	if(pid1>0)
	{
		printf("grandfather id: %d, my father id: %d\n",getpid(),getppid());
		wait(NULL);
	}
	else 
	if (pid1==0)
	{
		printf("father id:%d,my father id:%d\n", getpid(),getppid());
		pid2=fork();
		wait(NULL);
		if(pid2==0)
			printf("grandson id:%d ,my father id:%d\n", getpid(),getppid());
	}
	else 
		printf("error");
} 
