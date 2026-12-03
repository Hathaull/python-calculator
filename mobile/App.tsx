import { StatusBar } from "expo-status-bar";

import {
    SafeAreaProvider,
    SafeAreaView
} from "react-native-safe-area-context";

import Calculator from "./components/Calculator";
import styles from "./styles/calculatorStyles";

export default function App() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>

                <StatusBar style="light" />

                <Calculator />

            </SafeAreaView>
        </SafeAreaProvider>
    );
}