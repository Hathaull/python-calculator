import customtkinter as ctk
from .parser import parse, isValid, is_number
from .db import del_history, add_history, get_history
from PIL import Image
from pathlib import Path

class CalculatorGUI(ctk.CTk):
    """Graphical user interface for Python Calculator"""
    def __init__(self):
        super().__init__()
        self.setup_window()
        self.setupEntry()
        self.setup_buttons()
        

    def destroy(self):
        for callback_id in self.tk.call("after", "info"):
            self.after_cancel(callback_id)
        super().destroy()

    def setup_window(self):
        self.title("CalcForge")
        assets_path = Path(__file__).resolve().parent / "assets"
        self.iconbitmap(str(assets_path / "calcforge.ico"))
        self.geometry("400x523")
        self.resizable(False, False)
        self.grid_columnconfigure((0,1,2,3), weight=1)
        self.configure(fg_color="#091612")
        self.history_frame = ctk.CTkScrollableFrame(self, fg_color="#091612")

    def setupEntry(self):
        default_value = ctk.StringVar(value="0")
        self.input = ctk.CTkEntry(self, height=65, textvariable=default_value, justify="right", border_width=1, border_color="#374151",corner_radius=10, fg_color="#052E16", font=("Arial", 30), text_color="white")
        self.input.grid(row=0, column=0, columnspan=4, sticky="ew", pady=10, padx=10)

        self.mode_toggle = ctk.CTkSegmentedButton(self, values=["Standard", "Scientific"], height=40, fg_color="#091612", selected_color="#15803D", unselected_color="#14532D", corner_radius=12, font=("Arial", 18), selected_hover_color="#15803D", unselected_hover_color="#14532D", command=self.toggle_mode)
        self.mode_toggle.grid(row=1,column=0,columnspan=4,padx=10, pady=5, sticky="ew")
        self.mode_toggle.set("Standard")

        self.error_label = ctk.CTkLabel(self, text="", font=("Arial", 14), text_color="#FBBF24", fg_color="transparent")
        self.error_label.grid(row=2, column=0, columnspan=4)


    def toggle_history(self):
        if self.history_frame.winfo_ismapped():
            self.history_frame.place_forget()
        else:
            self.mode_toggle.set("Standard")
            self.toggle_mode("Standard")
            self.show_history()

    def select_history_entry(self, entry):
        input, lastindex = self.get_input_info()
        if input[lastindex] == " ":
            self.input.insert("end", entry)
        else:
            self.update_input(entry)
    
    def show_history(self):
        history = get_history()
        for widget in self.history_frame.winfo_children():
            widget.destroy()
                
        self.history_frame.place(relx=0, rely=0.3, relwidth=0.75, relheight=0.7)
        self.history_frame.lift()

        for expression, result in history:
            card = ctk.CTkFrame(
                self.history_frame,
                fg_color="#14532d",
                corner_radius=10
            )
            card.pack(fill="x", padx=4, pady=4)

            expression_label = ctk.CTkLabel(
                card,
                text=expression,
                font=("Arial", 13),
                text_color="#9CA3AF",
                anchor="w"
            )
            expression_label.pack(fill="x", padx=12, pady=(8, 0))

            result_label = ctk.CTkLabel(
                card,
                text=result,
                font=("Arial", 20),
                anchor="w"
            )
            result_label.pack(fill="x", padx=12, pady=(0, 8))

            callback = lambda _, res=result: self.select_history_entry(res)

            expression_label.bind("<Button-1>", callback)
            result_label.bind("<Button-1>", callback)

    def delete_history(self):
        del_history()
        for widget in self.history_frame.winfo_children():
            widget.destroy()
        
    
    def toggle_mode(self, mode):
        if mode == "Scientific":
            if self.history_frame.winfo_ismapped():
                self.history_frame.place_forget()
            self.geometry("400x718")
        else:
            self.geometry("400x523")
        for button in self.scientific_buttons:
            if mode == "Scientific":
                button.grid()
            else:
                button.grid_remove()
    

    # update the entry field
    def add_entry(self, entry):
        self.hide_error()
        st = self.input.get()
        if st == "0" and (entry.isdigit() or entry in ("π", "e")):
            self.update_input(entry)
        else:
            if entry in ["+","x","-","÷"]:
                self.add_operation(entry)
            elif entry in ["(", ")"]:
                self.add_brackets(entry)
            else: 
                self.add_digit(entry)

    def add_digit(self, entry):
        input, lastindex = self.get_input_info()
        if (entry.isdigit()  or entry in ("π", "e")) and len(input) >= 2 and input[lastindex] == "0" and input[lastindex - 1] == " ":
            self.update_input(entry, lastindex)
        else:
            if input[lastindex] != ")":
                self.input.insert("end", entry)


    def add_operation(self, entry):
        input, lastindex = self.get_input_info()
        op = " "+entry+" "
        if input[lastindex] == " ": 
            lastop = input[lastindex-1]
            if (lastop == "(" and entry != "-"):
                return False
            if (lastop == "÷" or lastop == "x" or lastop == "(" or lastop == "^") and entry == "-":
                self.input.insert("end",entry)
            else:
                self.update_input(op, lastindex-2)
        else:
            self.input.insert("end",op)
        return True

    def add_scientific(self, entry):
        self.hide_error()
        input, lastindex = self.get_input_info()
        if entry == "xʸ":
            self.add_operation("^")
        elif entry == "x²":
            if self.add_operation("^"):
                self.add_digit("2")
        elif entry == "e" or entry == "π":
            if input == "0" or input[lastindex] == " ":
                self.add_entry(entry)
        else:
            sci = entry + " ( "
            if input[lastindex] == " ":
                self.input.insert("end",sci)
            elif input == "0":
                self.update_input(sci)

    def add_brackets(self, entry):
        input, lastindex = self.get_input_info()
        if entry == "(":
            op = entry+" "            
            if input[lastindex] == " ":
                self.input.insert("end",op)
            elif input == "0":
                self.update_input(op)
        elif entry == ")" and (input[lastindex].isdigit() or input[lastindex] == ")" or input[lastindex] in ("π", "e")):
            op = " "+entry
            self.input.insert("end",op)


    # remove an entry 
    def del_entry(self):
        self.hide_error()
        input, lastindex = self.get_input_info()

        if lastindex > 0 and input != "( ":
            if input[lastindex-1] in ["+","x","-","÷"]:
                self.input.delete(lastindex-2, "end")
            elif input[lastindex-1] == "(" or input[lastindex] == ")":
                self.input.delete(lastindex-1, "end")
            else:
                self.input.delete(lastindex, "end")
        else:
            self.clear()

    # clear the entry field 
    def clear(self):
        self.hide_error()
        if len(self.input.get()) > 0:
            self.input.delete(0, "end")
        self.input.insert(0, "0")


    # calculate expression (call parser)
    def calc(self):
        if is_number(self.input.get()):
            return
        try:
            expression = self.input.get()
            if isValid(expression):
                res = parse(expression)
            else:
                raise ValueError("Invalid Expression")
        except ZeroDivisionError:
            self.error_label.configure(text="Cannot divide by zero")
            self.error_label.grid()
            return
        except ValueError as e:
            self.error_label.configure(text=str(e))
            self.error_label.grid()
            return
        if res.is_integer():
            res = int(res)
        self.update_input(f"{res:.12g}")
        add_history(expression, f"{res:.12g}")
        if self.history_frame.winfo_ismapped():
            self.show_history()
       
    #Helper functions 
    def hide_error(self):
        self.error_label.configure(text="")
    
    def update_input(self, new_entry, del_index = 0):
        self.input.delete(del_index, "end")
        self.input.insert(del_index, new_entry)

    def get_input_info(self):
        expression = self.input.get()
        return expression, len(expression) - 1

    def setup_buttons(self):
        operations = ["÷","x","-","+",]
        scientific_funcs = ["sin", "cos", "tan", "√", "ln", "log", "x²", "xʸ"]
        self.scientific_buttons = []


        # scientific functions:
        for i in range(len(scientific_funcs)):
            self.button = ctk.CTkButton(self, text=scientific_funcs[i], command=lambda i=i: self.add_scientific(scientific_funcs[i]), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
            self.button.grid(row=3+(i // 4), column=i%4, padx=5, pady=5)
            self.button.grid_remove()
            self.scientific_buttons.append(self.button)

        self.button = ctk.CTkButton(self, text="π", command=lambda: self.add_scientific("π"), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
        self.button.grid(row=5, column=1, padx=5, pady=5)
        self.button.grid_remove()
        self.scientific_buttons.append(self.button)

        self.button = ctk.CTkButton(self, text="e", command=lambda: self.add_scientific("e"), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
        self.button.grid(row=5, column=2, padx=5, pady=5)
        self.button.grid_remove()
        self.scientific_buttons.append(self.button)


        # numbers
        for i in range(1,10):
            self.button = ctk.CTkButton(self, text=str(i), command=lambda i=i: self.add_entry(str(i)), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
            self.button.grid(row=10+(-i // 3), column=(i-1)%3, padx=5, pady=5)
        
        # operations
        for i in range(4):
            self.button = ctk.CTkButton(self, text=operations[i], command=lambda i=i: self.add_entry(operations[i]), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#15803D", hover_color="#16A34A")
            self.button.grid(row=i+6, column=3, padx=5, pady=5)

        self.button = ctk.CTkButton(self, text="0", command=lambda: self.add_entry("0"), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
        self.button.grid(row=10, column=0, padx=5, pady=5)

        self.button = ctk.CTkButton(self, text=".", command=lambda: self.add_entry("."), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#14532D", hover_color="#166534")
        self.button.grid(row=10, column=1, padx=5, pady=5)

        self.button = ctk.CTkButton(self, text="=", command=lambda: self.calc(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#22C55E", hover_color="#86EFAC")
        self.button.grid(row=10, column=3, padx=5, pady=5)

        self.button = ctk.CTkButton(self, text="(", command=lambda: self.add_entry("("), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#15803D", hover_color="#16A34A")
        self.button.grid(row=6, column=0, padx=5, pady=5)
                
        self.button = ctk.CTkButton(self, text=")", command=lambda: self.add_entry(")"), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#15803D", hover_color="#16A34A")
        self.button.grid(row=6, column=1, padx=5, pady=5)

        self.button = ctk.CTkButton(self, text="del", command=lambda: self.del_entry(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#F97316", hover_color="#FDBA74")
        self.button.grid(row=6, column=2, padx=5, pady=5)
        
        self.button = ctk.CTkButton(self, text="clr", command=lambda: self.clear(), width=90, height=55, font=("Arial",24), text_color="white", corner_radius=12, fg_color="#F97316", hover_color="#FDBA74")
        self.button.grid(row=10, column=2, padx=5, pady=5)

        assets_path = Path(__file__).resolve().parent / "assets"

        self.delete_icon = ctk.CTkImage(
            dark_image=Image.open(assets_path / "trash.png"),
            size=(20,20)
        )

        self.history_icon = ctk.CTkImage(
            dark_image=Image.open(assets_path / "history.png"),
            size=(20,20)
        )

        self.history_button = ctk.CTkButton(
            self,
            text="",
            image = self.history_icon,
            width=35,
            height=30,
            command=self.toggle_history,
            corner_radius=6, fg_color="#15803D", hover_color="#166534",
        )

        self.history_delete = ctk.CTkButton(
            self,
            text="",
            image = self.delete_icon,
            width=35,
            height=30,
            command=self.delete_history,
            corner_radius=6, fg_color="#15803D", hover_color="#166534",
        )

        self.history_button.place(relx=0.83, rely=1.0, anchor="s", y=-5)
        self.history_button.lift()

        self.history_delete.place(relx=0.93, rely=1.0, anchor="s", y=-5)
        self.history_delete.lift()
