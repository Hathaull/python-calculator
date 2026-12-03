import Keypad from "./Keypad";
import Sidebar from "./Sidebar";
import History from "./History";
import { View, Text, Pressable, ScrollView } from "react-native";

import {
    Calculator as CalculatorIcon,
    History as HistoryIcon,
    Trash2
} from "lucide-react-native";

import { useState, useEffect, useRef } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import styles, { colors } from "../styles/calculatorStyles";

import type { ComponentRef } from "react";


export type Calculation = {
    expression: string;
    result: string;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;


function Calculator() {

    // ==================== STATE ====================

    const [expression, setExpression] = useState("0");
    const [error, setError] = useState("");

    const [history, setHistory] = useState<Calculation[]>([]);
    const [historyOpen, setHistoryOpen] = useState(false);
    const [historyReady, setHistoryReady] = useState(false);

    const [toggle, setToggle] = useState(false);

    const inputRef = useRef<ComponentRef<typeof ScrollView>>(null);


    // ==================== HISTORY STORAGE ====================

    useEffect(() => {
        let cancelled = false;

        async function loadHistory() {
            try {
                const saved = await AsyncStorage.getItem("history");

                if (cancelled) {
                    return;
                }

                if (saved !== null) {
                    const storedHistory: Calculation[] = JSON.parse(saved);

                    setHistory(prev => [...storedHistory, ...prev]);
                }

                setHistoryReady(true);

            } catch (err) {
                console.log("Failed to load history", err);
            }
        }

        loadHistory();

        return () => {
            cancelled = true;
        };
    }, []);


    useEffect(() => {
        if (historyReady) {
            AsyncStorage.setItem(
                "history",
                JSON.stringify(history)
            ).catch(err => {
                console.log("Failed to save history", err);
            });
        }
    }, [history, historyReady]);


    // ==================== STANDARD INPUT ====================

    function processInput(entry: string): void {
        setError("");

        if (expression == "0" && isNumberInput(entry)) {
            setExpression(entry);
        } else {
            switch (entry) {
                case "C":
                    clearDisplay();
                    return;

                case "⌫":
                    backspace();
                    return;

                case "=":
                    calculate();
                    return;
            }

            if (["+", "x", "-", "÷"].includes(entry)) {
                addOperation(entry);

            } else if (entry == "(" || entry == ")") {
                addBrackets(entry);

            } else {
                addDigit(entry);
            }
        }
    }


    // ==================== SCIENTIFIC INPUT ====================

    function processScientific(entry: string): void {
        setError("");

        const lastIndex = expression.length - 1;

        if (entry == "xʸ") {
            addOperation("^");

        } else if (entry == "x²") {
            if (expression[lastIndex] != " " && addOperation("^")) {
                setExpression(prev => prev + "2");
            }

        } else if (entry == "π" || entry == "e") {
            if (expression == "0" || expression[lastIndex] == " ") {
                processInput(entry);
            }

        } else {
            const sci = entry + " ( ";

            if (expression[lastIndex] == " ") {
                setExpression(expression + sci);

            } else if (expression == "0") {
                setExpression(sci);
            }
        }
    }


    // ==================== HISTORY HANDLERS ====================

    function addHistory(entry: string): void {
        const lastIndex = expression.length - 1;

        if (expression[lastIndex] == " ") {
            setExpression(expression + entry);
        } else {
            setExpression(entry);
        }

        setError("");
        setHistoryOpen(false);
    }

    function delHistory(): void {
        setHistory([]);
    }


    // ==================== EXPRESSION HANDLERS ====================

    function addOperation(entry: string): boolean {
        const lastIndex = expression.length - 1;
        const op = " " + entry + " ";

        if (expression[lastIndex] == " ") {
            const lastop = expression[lastIndex - 1];

            if (lastop == "(" && entry != "-") {
                return false;
            }

            if (
                (lastop == "÷" ||
                 lastop == "x" ||
                 lastop == "(" ||
                 lastop == "^") &&
                entry == "-"
            ) {
                setExpression(expression + entry);

            } else {
                setExpression(
                    expression.slice(0, lastIndex - 2) + op
                );
            }

        } else {
            setExpression(expression + op);
        }

        return true;
    }


    function addBrackets(entry: string): void {
        const lastIndex = expression.length - 1;

        if (entry == "(") {
            const bracket = entry + " ";

            if (expression[lastIndex] == " ") {
                setExpression(expression + bracket);

            } else if (expression == "0") {
                setExpression("( ");
            }

        } else if (
            entry == ")" &&
            (isNumberInput(expression[lastIndex]) ||
             expression[lastIndex] == ")")
        ) {
            const bracket = " " + entry;

            setExpression(expression + bracket);
        }
    }


    function addDigit(entry: string): void {
        const lastIndex = expression.length - 1;

        if (
            isNumberInput(entry) &&
            expression.length >= 2 &&
            expression[lastIndex] == "0" &&
            expression[lastIndex - 1] == " "
        ) {
            setExpression(
                expression.slice(0, lastIndex) + entry
            );

        } else {
            if (expression[lastIndex] != ")") {
                setExpression(expression + entry);
            }
        }
    }


    function clearDisplay(): void {
        setError("");
        setExpression("0");
    }


    function backspace(): void {
        setError("");

        const lastIndex = expression.length - 1;

        if (lastIndex > 0 && expression != "( ") {

            if (["+", "x", "-", "÷"].includes(expression[lastIndex - 1])) {
                setExpression(expression.slice(0, lastIndex - 2));

            } else if (
                expression[lastIndex - 1] == "(" ||
                expression[lastIndex - 1] == ")"
            ) {
                setExpression(expression.slice(0, lastIndex - 1));

            } else {
                setExpression(expression.slice(0, lastIndex));
            }

        } else {
            clearDisplay();
        }
    }


    // ==================== CALCULATION ====================

    async function calculate(): Promise<void> {
        if (Number.isFinite(Number(expression))) {
            return;
        }

        try {
            const valid = await isValid(expression);

            if (valid) {
                const res = await parse(expression);
                const rounded = Number(Number(res).toFixed(12));

                setExpression(rounded.toString());

            } else {
                throw new Error("Invalid input");
            }

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Invalid expression"
            );
        }
    }


    // ==================== API REQUESTS ====================

    async function isValid(exp: string): Promise<boolean> {

        if (!API_URL) {
            throw new Error("Backend URL not configured");
        }

        const response = await fetch(`${API_URL}/verify`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                expression: exp
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }

        const data = await response.json();

        return data.valid;
    }


    async function parse(exp: string): Promise<string> {

        if (!API_URL) {
            throw new Error("Backend URL not configured");
        }

        const response = await fetch(`${API_URL}/calculate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                expression: exp
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }

        const data = await response.json();

        const newHistory = {
            expression: exp,
            result: String(data.expression)
        };

        setHistory(prev => [...prev, newHistory]);

        return String(data.expression);
    }


    // ==================== HELPERS ====================

    function isNumberInput(value: string): boolean {
        return "0123456789πe".includes(value) &&
               value.length === 1;
    }


    // ==================== INTERFACE ====================

    return (
        <>
            {/* Header */}

            <View style={styles.header}>

                <CalculatorIcon
                    size={28}
                    color={colors.accent}
                />

                <Text style={styles.heading}>
                    CalcForge
                </Text>

                <Pressable
                    onPress={() => setHistoryOpen(prev => !prev)}
                    accessibilityRole="button"
                    accessibilityLabel="Toggle history"
                    hitSlop={8}
                >
                    <HistoryIcon
                        size={28}
                        color={colors.accent}
                    />
                </Pressable>

                {historyOpen && (
                    <Pressable
                        onPress={delHistory}
                        accessibilityRole="button"
                        accessibilityLabel="Clear history"
                        hitSlop={8}
                    >
                        <Trash2
                            size={28}
                            color={colors.red}
                        />
                    </Pressable>
                )}

            </View>


            {/* Mode buttons */}

            {!historyOpen && (
                <View style={styles.modeRow}>

                    <Pressable
                        style={[
                            styles.modeButton,
                            !toggle && styles.modeActive
                        ]}
                        onPress={() => setToggle(false)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: !toggle }}
                    >
                        <Text style={styles.modeText}>
                            Standard
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[
                            styles.modeButton,
                            toggle && styles.modeActive
                        ]}
                        onPress={() => setToggle(true)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: toggle }}
                    >
                        <Text style={styles.modeText}>
                            Scientific
                        </Text>
                    </Pressable>

                </View>
            )}


            {/* Calculator display */}

            <View style={styles.display}>

                <ScrollView
                    ref={inputRef}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.displayContent}
                    onContentSizeChange={() => {
                        inputRef.current?.scrollToEnd({
                            animated: false
                        });
                    }}
                >
                    <Text style={styles.displayText}>
                        {expression}
                    </Text>
                </ScrollView>

            </View>


            {/* Error message */}

            <Text style={styles.error}>
                {error}
            </Text>


            {/* Keypad or History */}

            {historyOpen ? (
                <History
                    onPress={addHistory}
                    currHistory={history}
                />

            ) : (
                <View style={styles.keypad}>

                    <Sidebar
                        onPress={processScientific}
                        scientific={toggle}
                    />

                    <Keypad
                        onPress={processInput}
                    />

                </View>
            )}
        </>
    );
}

export default Calculator;