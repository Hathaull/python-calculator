import customtkinter as ctk
from .parser import parse


class CalculatorGUI(ctk.CTk):
    """Graphical user interface for Python Calculator"""
    def __init__(self):
        super().__init__()
        self.setup_window()
        self.setupEntry()
        self.setup_buttons()

    def setup_window(self):
        self.title("Calculator")
        self.geometry("600x400")
        self.grid_columnconfigure((0,1,2,3), weight=1)

    def setupEntry(self):
        default_value = ctk.StringVar(value="0")
        self.input = ctk.CTkEntry(self, width=300, height=65, placeholder_text="Enter Operation", textvariable=default_value, justify="right", border_width=1, border_color="#374151",corner_radius=10, fg_color="#10241C", font=("Arial", 30), text_color="white")
        self.input.grid(row=0, column=0, columnspan=4, sticky="ew", pady=20, padx=10)

    # update the entry field
    def add_entry(self, entry):
        st = self.input.get()
        if st == "0" and entry.isdigit():
            self.clear()
        self.input.insert("end",entry)

    # remove an entry 
    def del_entry(self):
        lastindex = len(self.input.get()) - 1
        if lastindex >= 0:
            self.input.delete(lastindex, "end")

    # clear the entry field 
    def clear(self):
        if len(self.input.get()) > 0:
            self.input.delete(0, "end")

    # calculate expression (call parser)
    def calc(self):
        try:
            res = parse(self.input.get())
        except ZeroDivisionError:
            print("Cannot divide by zero")
            return
        if res.is_integer():
            res = int(res)
        self.clear()
        self.input.insert(0, str(res))


    def setup_buttons(self):
        operations = ["+","x","-","÷"]

        # numbers
        for i in range(1,10):
            self.button = ctk.CTkButton(self, text=str(i), command=lambda i=i: self.add_entry(str(i)))
            self.button.grid(row=4+(-i // 3), column=(i-1)%3, padx=10, pady=10)
        
        # operations
        for i in range(4):
            self.button = ctk.CTkButton(self, text=operations[i], command=lambda i=i: self.add_entry(operations[i]))
            self.button.grid(row=i+1, column=3, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="0", command=lambda: self.add_entry("0"))
        self.button.grid(row=4, column=0, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text=".", command=lambda: self.add_entry("."))
        self.button.grid(row=4, column=1, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="=", command=lambda: self.calc())
        self.button.grid(row=4, column=2, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="del", command=lambda: self.del_entry())
        self.button.grid(row=5, column=0, padx=10, pady=10, sticky="ew",columnspan=2)
        
        self.button = ctk.CTkButton(self, text="clr", command=lambda: self.clear())
        self.button.grid(row=5, column=2, padx=10, pady=10, sticky="ew",columnspan=2)

