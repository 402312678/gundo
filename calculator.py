def calculator():
    print("******Welcome to the simple calculator*********")
    print("Please select an operation:")

    print("1. Addition")
    print("2.Subtraction")
    print("3.Division")
    print("4.Multiplication")

    choice =input("please select you operattor +,-,/,*:")

    if(choice=='+'):
        num1=int(input("Enter the first number:"))
        num2=int(input("Enter the first number:"))
        result=num1+num2
        print("The result is:",result)
    elif(choice=='-'):
        num1=int(input("Enter the first number:"))
        num2=int(input("Enter the first number:"))
        result=num1-num2
        print("The result is:",result)
    elif(choice=='/'):
        num1=int(input("Enter the first number:"))
        num2=int(input("Enter the first number:"))
        result=num1/num2
        print("The result is:",result)
    elif(choice=='*'):
        num1=int(input("Enter the first number:"))
        num2=int(input("Enter the first number:"))
        result=num1*num2
        print("The result is:",result)
calculator()