"""F_name=input("Enter your name:")
age=input("Enter your age:")
print(f"your name is: {F_name} and your age is: {age} ")
"""
"""F_number=int(input("Enter your first number: "))
S_number=int(input("Enter your second number: "))
T_number=F_number + S_number
print(f"The sum of your numbers is: {T_number}")"""

sending_fees=0.02
exchange_rate=655
user_amount=int(input("Enter the amount: "))
fee_amount=sending_fees*user_amount
amount_plus_fees=user_amount + fee_amount
receiving_amount=exchange_rate*user_amount
print(f"The amount plus sending fees is: ${amount_plus_fees} and your family will received {receiving_amount:,}CFA")

user_answer=input("Do you want to proceed?")
if user_answer=='yes':
    print("Proceed with the payment")
else:
    print("See you, Bye Bye")