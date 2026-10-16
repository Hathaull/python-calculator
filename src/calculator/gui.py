import customtkinter as ctk
from .parser import parse, isValid


class CalculatorGUI(ctk.CTk):
    """Graphical user interface for Python Calculator"""
    def __init__(self):
        super().__init__()
        self.setup_window()
        self.setupEntry()
        self.setup_buttons()

    def setup_window(self):
        self.title("Calculator")
        self.geometry("500x500")
        self.grid_columnconfigure((0,1,2,3), weight=1)
        self.configure(fg_color="#091610")

    def setupEntry(self):
        default_value = ctk.StringVar(value="0")
        self.input = ctk.CTkEntry(self, width=300, height=65, textvariable=default_value, justify="right", border_width=1, border_color="#374151",corner_radius=10, fg_color="#10241C", font=("Arial", 30), text_color="white")
        self.input.grid(row=0, column=0, columnspan=4, sticky="ew", pady=20, padx=10)

    # update the entry field
    def add_entry(self, entry):
        st = self.input.get()
        if st == "0" and entry.isdigit():
            self.input.delete(0, "end")
            self.input.insert(0, entry)
        else:
            if entry in ["+","x","-","÷"]:
                self.add_operation(entry)
            else:
                self.input.insert("end", entry)

    def add_operation(self, entry):
        lastindex = len(self.input.get()) - 1
        op = " "+entry+" "

        if self.input.get()[lastindex] == " ": 
            lastop = self.input.get()[lastindex-1]
            if (lastop == "÷" or lastop == "x") and entry == "-":
                self.input.insert("end",entry)
            else:
                self.input.delete(lastindex-2, "end")
                self.input.insert("end",op)
        else:
            self.input.insert("end",op)
        
    # remove an entry 
    def del_entry(self):
        lastindex = len(self.input.get()) - 1
        if lastindex > 0:
            if self.input.get()[lastindex] == " ":
                self.input.delete(lastindex-2, "end")
            else:
                self.input.delete(lastindex, "end")
        else:
            self.clear()

    # clear the entry field 
    def clear(self):
        if len(self.input.get()) > 0:
            self.input.delete(0, "end")
        self.input.insert(0, "0")


    # calculate expression (call parser)
    def calc(self):
        try:
            expression = self.input.get()
            if isValid(expression):
                res = parse(expression)
            else:
                raise ValueError("Invalid expression")
        except ZeroDivisionError:
            print("Cannot divide by zero")
            return
        except ValueError as e:
            print(e)
            return
        if res.is_integer():
            res = int(res)
        self.input.delete(0, "end")
        self.input.insert(0, str(res))


    def setup_buttons(self):
        operations = ["+","x","-","÷"]

        # numbers
        for i in range(1,10):
            self.button = ctk.CTkButton(self, text=str(i), command=lambda i=i: self.add_entry(str(i)), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#1C3027", hover_color="#305440")
            self.button.grid(row=4+(-i // 3), column=(i-1)%3, padx=10, pady=10)
        
        # operations
        for i in range(4):
            self.button = ctk.CTkButton(self, text=operations[i], command=lambda i=i: self.add_entry(operations[i]), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#24543B", hover_color="#3A7A56")
            self.button.grid(row=i+1, column=3, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="0", command=lambda: self.add_entry("0"), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#1C3027", hover_color="#305440")
        self.button.grid(row=4, column=0, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text=".", command=lambda: self.add_entry("."), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#1C3027", hover_color="#305440")
        self.button.grid(row=4, column=1, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="=", command=lambda: self.calc(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#15803D", hover_color="#16A34A")
        self.button.grid(row=4, column=2, padx=10, pady=10)

        self.button = ctk.CTkButton(self, text="del", command=lambda: self.del_entry(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#37483D", hover_color="#4B6353")
        self.button.grid(row=5, column=0, padx=10, pady=10, sticky="ew",columnspan=2)
        
        self.button = ctk.CTkButton(self, text="clr", command=lambda: self.clear(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12,border_width=1, fg_color="#37483D", hover_color="#4B6353")
        self.button.grid(row=5, column=2, padx=10, pady=10, sticky="ew",columnspan=2)

