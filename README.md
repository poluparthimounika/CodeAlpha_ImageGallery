<!-- # CodeAlpha Basic Chatbot 🤖

A simple rule-based chatbot developed using Python as part of the CodeAlpha Python Programming Internship.

## 📌 Project Description

This chatbot interacts with users through the command line and provides predefined responses based on user input. It uses basic Python concepts such as functions, dictionaries, loops, conditional statements, and input/output operations.

## ✨ Features

- Responds to greetings such as `hello` and `hi`
- Answers simple questions like `how are you`
- Provides information about itself
- Includes a `help` command
- Handles unknown messages
- Handles empty input
- Allows the user to exit using `bye`
- Case-insensitive user input

## 🛠️ Technologies Used

- Python

## 📚 Concepts Used

- Functions
- Dictionaries
- While Loop
- Conditional Statements
- String Methods
- Input and Output

## ▶️ How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/poluparthimounika/CodeAlpha_BasicChatbot.git -->

def get_response(user_input):
    """Returns a response based on keywords found in the user's message."""

    user_input = user_input.strip().lower()

    if not user_input:
        return "Please enter a message."

    # Greetings
    if any(word in user_input for word in ["hello", "hi", "hey", "hii"]):
        return "Hello! Nice to meet you. How can I help you?"

    # How are you
    elif "how are you" in user_input or "how r you" in user_input:
        return "I'm doing great, thank you for asking! How are you?"

    # Bot name
    elif "your name" in user_input or "who are you" in user_input:
        return "I am a simple rule-based chatbot created using Python for the CodeAlpha internship."

    # Help
    elif "help" in user_input or "what can you do" in user_input:
        return "I can chat with you and answer simple questions. Try greeting me or asking how I am!"

    # Thank you
    elif "thank" in user_input or "thanks" in user_input:
        return "You're welcome! Happy to help."

    # Goodbye
    elif any(word in user_input for word in ["bye", "goodbye", "exit", "quit"]):
        return "Goodbye! Have a great day!"

    # Unknown input
    else:
        return "That's interesting! I'm still a simple chatbot, so I may not understand everything. Try asking me something simple."


def chatbot():
    print("=" * 60)
    print("          CODEALPHA - BASIC PYTHON CHATBOT 🤖")
    print("=" * 60)
    print("Hello! I am Mounika's Python Chatbot.")
    print("You can talk to me naturally. Type 'bye' to exit.")
    print("-" * 60)

    while True:
        user_input = input("You: ")

        response = get_response(user_input)
        print("Bot:", response)

        # Exit when user says bye, goodbye, exit, or quit
        user_input_lower = user_input.strip().lower()

        if any(word in user_input_lower for word in ["bye", "goodbye", "exit", "quit"]):
            print("-" * 60)
            print("Chat ended successfully. Thank you for using the chatbot!")
            break


if __name__ == "__main__":
    chatbot()