import { View, Text, Pressable } from "react-native";
import styles from "../styles/calculatorStyles";

type KeypadProps = {
    onPress: (value: string) => void;
};

type Key = {
    label: string;
    value: string;
    style: "calcNumber" | "calcOperation" | "calcClear" | "calcEquals";
};

type KeypadRowProps = {
    keys: Key[];
    onPress: (value: string) => void;
};

const rows: Key[][] = [
    [
        { label: "C", value: "C", style: "calcClear" },
        { label: "(", value: "(", style: "calcOperation" },
        { label: ")", value: ")", style: "calcOperation" },
        { label: "÷", value: "÷", style: "calcOperation" }
    ],
    [
        { label: "7", value: "7", style: "calcNumber" },
        { label: "8", value: "8", style: "calcNumber" },
        { label: "9", value: "9", style: "calcNumber" },
        { label: "×", value: "x", style: "calcOperation" }
    ],
    [
        { label: "4", value: "4", style: "calcNumber" },
        { label: "5", value: "5", style: "calcNumber" },
        { label: "6", value: "6", style: "calcNumber" },
        { label: "−", value: "-", style: "calcOperation" }
    ],
    [
        { label: "1", value: "1", style: "calcNumber" },
        { label: "2", value: "2", style: "calcNumber" },
        { label: "3", value: "3", style: "calcNumber" },
        { label: "+", value: "+", style: "calcOperation" }
    ],
    [
        { label: "⌫", value: "⌫", style: "calcClear" },
        { label: "0", value: "0", style: "calcNumber" },
        { label: ".", value: ".", style: "calcNumber" },
        { label: "=", value: "=", style: "calcEquals" }
    ]
];

const pressedStyles = {
    calcNumber: styles.calcNumberPressed,
    calcOperation: styles.calcOperationPressed,
    calcClear: styles.calcClearPressed,
    calcEquals: styles.calcEqualsPressed
};

export function KeypadRow({ keys, onPress }: KeypadRowProps) {
    return (
        <View style={styles.keypadRow}>
            {keys.map(key => (
                <Pressable
                    key={key.value}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.calcButton,
                        styles[key.style],
                        pressed && pressedStyles[key.style],
                        pressed && styles.buttonPressed
                    ]}
                    onPress={() => onPress(key.value)}
                >
                    <Text style={styles.buttonText}>
                        {key.label}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}

function Keypad({ onPress }: KeypadProps) {
    return (
        <>
            {rows.map((row, index) => (
                <KeypadRow
                    key={index}
                    keys={row}
                    onPress={onPress}
                />
            ))}
        </>
    );
}

export default Keypad;