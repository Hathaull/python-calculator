import customtkinter as ctk


class CalculatorGUI(ctk.CTk):
    """Graphical user interface for Python Calculator 
        Idea: 
        - The calculator shall provide a desktop graphical interface.
        - The interface shall display buttons for digits (0–9) and basic arithmetic operations.
        - The interface shall provide a display area for user input and calculation results.
        - The interface shall include Clear, Backspace, and Equals buttons.
        basic design: 
        buttons needed : 0-9, 4 operations, period for floats, backspace, equals -> 18 buttons (we can use a 4x4 grid)
        the input bar can have a column span of 4
        """
    def __init__(self):
        super().__init__()

        self.title("my app")
        self.geometry("500x500")
        self.grid_columnconfigure((0,1,2,3), weight=1)

        self.input = ctk.CTkEntry(self, placeholder_text="Enter Operation")
        self.input.grid(row=0, column=0, columnspan=4, sticky="ew")

        self.setup_buttons()

    def button_callback(self, display):
        print("pressed"+display)

    def setup_buttons(self):
        operations = ["+","x","-","÷"]

        # numbers
        for i in range(1,10):
            self.button = ctk.CTkButton(self, text=str(i), command=lambda i=i: self.button_callback(str(i)))
            self.button.grid(row=4+(-i // 3), column=(i-1)%3, padx=10, pady=20)
        

        # operations
        for i in range(4):
            self.button = ctk.CTkButton(self, text=operations[i], command=lambda i=i: self.button_callback(operations[i]))
            self.button.grid(row=i+1, column=3, padx=10, pady=20)

         # 0
        self.button = ctk.CTkButton(self, text="0", command=lambda: self.button_callback("0"))
        self.button.grid(row=4, column=0, padx=10, pady=20)
        

        self.button = ctk.CTkButton(self, text=".", command=lambda: self.button_callback("."))
        self.button.grid(row=4, column=1, padx=10, pady=20)

        self.button = ctk.CTkButton(self, text="=", command=lambda: self.button_callback("="))
        self.button.grid(row=4, column=2, padx=10, pady=20)

        self.button = ctk.CTkButton(self, text="del", command=lambda: self.button_callback("del"))
        self.button.grid(row=5, column=0, padx=10, pady=20, sticky="ew",columnspan=2)
        
        self.button = ctk.CTkButton(self, text="clr", command=lambda: self.button_callback("clr"))
        self.button.grid(row=5, column=2, padx=10, pady=20, sticky="ew",columnspan=2)

        






