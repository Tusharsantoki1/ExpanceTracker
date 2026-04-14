import ExpenseProvider from "@/src/context/ExpenseContext";
import AppNavigator from "@/src/navigation/AppNavigator";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ExpenseProvider>
          <AppNavigator />
        </ExpenseProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
