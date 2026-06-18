package com.example.fliesspring.userAspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LogingingAspect {
    // Pointcut: מגדיר על אילו פונקציות ה-Aspect יחול.
// כאן זה יחול על כל הפונקציות בתוך חבילת ה-service
    @Around("execution(* com.example.fliesspring.service.*.*(..))")
    public Object logExecution(ProceedingJoinPoint joinPoint) throws Throwable {
        String methodName = joinPoint.getSignature().getName();
// הדפסה בתחילת הפונקציה
        System.out.println("--- מתחילה לבצע את הפונקציה: " + methodName + " ---");
        try {
// ביצוע הפונקציה המקורית
            Object result = joinPoint.proceed();
// הדפסה בסיום מוצלח
            System.out.println("--- הפונקציה " + methodName + " הסתיימה בהצלחה ---");
            return result;
        } catch (Throwable throwable) {
// הדפסה במקרה של שגיאה
            System.out.println("--- הפונקציה " + methodName + " נכשלה עם שגיאה ---");
            throw throwable;
        }
    }

}
