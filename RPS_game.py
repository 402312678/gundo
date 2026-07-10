import random
def RPS_game():
    choices=["Rock","Paper","Scissors"]
    user_input=input("Enter your choice (Rock, Paper, Scissors): ")
    computer_input=random.choice(choices)
    print("Computer chose:", computer_input)

    if user_input==computer_input:
        print("It's a tie!")
    elif user_input=="Rock":
        if computer_input=="Scissors":
            print("You win!")
        else:
            print("Computer wins!")
    elif user_input=="Paper":
        if computer_input=="Rock":
            print("You win!")
        else:
            print("Computer wins!")
    elif user_input=="Scissors":
        if computer_input=="Paper":
            print("You win!")
        else:
            print("Computer wins!")

            RPS_game()