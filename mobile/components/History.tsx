import { ScrollView, Text, Pressable } from "react-native";
import type { Calculation } from "./Calculator";
import styles from "../styles/calculatorStyles";

type HistoryProps = {
    onPress: (value: string) => void;
    currHistory: Calculation[];
};

function History({ onPress, currHistory }: HistoryProps) {
    return (
        <ScrollView
            style={styles.historyContainer}
            contentContainerStyle={styles.historyList}
        >
            {currHistory.length === 0 && (
                <Text style={styles.emptyHistory}>
                    No calculations yet
                </Text>
            )}

            {currHistory.map((calculation, index) => (
                <Pressable
                    key={index}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.historyCard,
                        pressed && styles.historyCardPressed
                    ]}
                    onPress={() => onPress(calculation.result)}
                >
                    <Text style={styles.historyExpression}>
                        {calculation.expression}
                    </Text>

                    <Text style={styles.historyResult}>
                        {calculation.result}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
    );
}

export default History;