import customtkinter as ctk


class CalculatorGUI(ctk.CTk):
    """Graphical user interface for Python Calculator"""
    def __init__(self):
        super().__init__()

        self.title("my app")
        self.geometry("500x350")
        self.grid_columnconfigure((0,1,2,3), weight=1)

        default_value = ctk.StringVar(value="0")
        self.input = ctk.CTkEntry(self, placeholder_text="Enter Operation", textvariable=default_value)
        self.input.grid(row=0, column=0, columnspan=4, sticky="ew", pady=20, padx=10)

        self.setup_buttons()

    def button_callback(self, display):
        print("pressed"+display)

    def setup_buttons(self):
        operations = ["+","x","-","÷"]

        # numbers
        for i in range(1,10):
            self.button = ctk.CTkButton(self, text=str(i), command=lambda i=i: self.button_callback(str(i)))
            self.button.grid(row=4+(-i // 3), column=(i-1)%3, padx=10, pady=10)
        
        # operations
        for i in range(4):
            self.button = ctk.CTkButton(self, text=operations[i], command=lambda i=i: self.button_callback(operations[i]))
            self.button.grid(row=i+1, column=3, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="0", command=lambda: self.button_callback("0"))
        self.button.grid(row=4, column=0, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text=".", command=lambda: self.button_callback("."))
        self.button.grid(row=4, column=1, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="=", command=lambda: self.button_callback("="))
        self.button.grid(row=4, column=2, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="del", command=lambda: self.button_callback("del"))
        self.button.grid(row=5, column=0, padx=10, pady=10, sticky="ew",columnspan=2)
        
        self.button = ctk.CTkButton(self, text="clr", command=lambda: self.button_callback("clr"))
        self.button.grid(row=5, column=2, padx=10, pady=10, sticky="ew",columnspan=2)
