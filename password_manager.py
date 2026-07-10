import random

def password_manager():
    passwords = {}
    while True:
        print("Password Manager")
        print("1. Add a password")
        print("2. Retrieve a password")
        print("3. Exit")
        choice = input("Enter your choice: ")

        if choice == "1":
            account = input("Enter the account name: ")
            password = input("Enter the password: ")
            passwords[account] = password
            print(f"Password for {account} added successfully.")
        elif choice == "2":
            account = input("Enter the account name to retrieve the password: ")
            if account in passwords:
                print(f"Password for {account}: {passwords[account]}")
            else:
                print(f"No password found for {account}.")
        elif choice == "3":
            print("Exiting Password Manager.")
            break
        else:
            print("Invalid choice. Please try again.")
password_manager()