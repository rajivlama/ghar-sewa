import random

def number_guessing_game():
    # Generate a random number between 1 and 2
    secret_number = random.randint(1, 2)
    
    print("Welcome to the Number Guessing Game!")
    print("I'm thinking of a number between 1 and 2.")
    print("Can you guess it?")
    
    while True:
        try:
            # Get user's guess
            guess = int(input("\nEnter your guess (1 or 2): "))
            
            # Check if guess is valid
            if guess < 1 or guess > 2:
                print("Please enter either 1 or 2!")
                continue
            
            # Check if guess is correct
            if guess == secret_number:
                print(f"Congratulations! You guessed it! The number was {secret_number}.")
                break
            else:
                print("Wrong guess! Try again.")
                
        except ValueError:
            print("Please enter a valid number (1 or 2)!")

if __name__ == "__main__":
    number_guessing_game()

