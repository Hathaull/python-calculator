import { StyleSheet } from "react-native";

export const colors = {
    background: "#091612",
    display: "#032e15",

    green900: "#0d542b",
    green800: "#016630",
    green700: "#008236",
    green600: "#00a63e",
    green500: "#00c950",
    green300: "#7bf1a8",

    clear: "#9a4d16",
    clearPressed: "#b56124",

    accent: "#83eda6",
    white: "#ffffff",
    gray: "#99a1af",
    red: "#ff6467",
    amber: "#ffb900"
};

const styles = StyleSheet.create({

    // Main application

    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
        gap: 8
    },

    // Header

    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    heading: {
        flex: 1,
        color: colors.white,
        fontSize: 30,
        fontWeight: "700"
    },

    // Standard / Scientific mode buttons

    modeRow: {
        flexDirection: "row",
        gap: 8
    },

    modeButton: {
        flex: 1,
        backgroundColor: colors.green800,
        borderRadius: 8,
        padding: 8,
        alignItems: "center"
    },

    modeActive: {
        backgroundColor: colors.green600
    },

    modeText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: "500"
    },

    // Calculator display

    display: {
        backgroundColor: colors.display,
        borderRadius: 8,
        height: 88,
        padding: 16
    },

    displayContent: {
        flexGrow: 1,
        justifyContent: "flex-end",
        alignItems: "center"
    },

    displayText: {
        color: colors.white,
        fontSize: 37.5,
        fontWeight: "600",
        fontVariant: ["tabular-nums"]
    },

    error: {
        color: colors.amber,
        fontSize: 18,
        textAlign: "center",
        height: 28
    },

    // Keypad layout

    keypad: {
        flex: 1,
        gap: 8
    },

    keypadRow: {
        flex: 1,
        flexDirection: "row",
        gap: 8
    },

    // Shared calculator button

    calcButton: {
        flex: 1,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center"
    },

    buttonText: {
        color: colors.white,
        fontSize: 24,
        fontWeight: "600"
    },

    // Button colours

    calcNumber: {
        backgroundColor: colors.green900
    },

    calcOperation: {
        backgroundColor: colors.green700
    },

    calcClear: {
        backgroundColor: colors.clear
    },

    calcEquals: {
        backgroundColor: colors.green500
    },

    // Pressed button colours

    calcNumberPressed: {
        backgroundColor: colors.green800
    },

    calcOperationPressed: {
        backgroundColor: colors.green600
    },

    calcClearPressed: {
        backgroundColor: colors.clearPressed
    },

    calcEqualsPressed: {
        backgroundColor: colors.green300
    },

    buttonPressed: {
        transform: [{ scale: 0.95 }]
    },

    // History

    historyContainer: {
        flex: 1
    },

    historyList: {
        gap: 8
    },

    historyCard: {
        backgroundColor: colors.green900,
        borderRadius: 8,
        padding: 12
    },

    historyCardPressed: {
        backgroundColor: colors.green800
    },

    historyExpression: {
        color: colors.gray,
        fontSize: 14
    },

    historyResult: {
        color: colors.white,
        fontSize: 20
    },

    emptyHistory: {
        color: colors.accent,
        fontSize: 16,
        textAlign: "center",
        padding: 16
    }
});

export default styles;