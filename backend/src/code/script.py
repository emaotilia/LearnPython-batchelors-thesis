def Fibonacci (n):
    a, b = 0, 1 
    print (a, end=" ") 
    for _ in range (n-1):
        a, b = b, a + b 
        print (a, end = " ") 
    
n = int(input()) 
Fibonacci (n)