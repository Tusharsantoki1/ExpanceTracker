import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCategoryColor, getId } from "../screens/helper.js";

export const ExpenseContext = createContext();

function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get data from storage on first load
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const storedExpenses = await AsyncStorage.getItem("expenses");
        if (storedExpenses) {
          setExpenses(JSON.parse(storedExpenses));
        }
      } catch (error) {
        console.error("Error fetching expenses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  // Save data after initial load completes
  useEffect(() => {
    if (loading) return;

    const saveExpenses = async () => {
      try {
        await AsyncStorage.setItem("expenses", JSON.stringify(expenses));
      } catch (error) {
        console.error("Error saving expenses:", error);
      }
    };

    saveExpenses();
  }, [expenses, loading]);

  const addExpense = (expense) => {
    const newExpense = {
      id: getId(),
      title: expense.title,
      amount: Number(expense.amount),
      category: expense.category.name,
      date: expense.date,
      color: getCategoryColor(expense.category.color),
      icon: expense.category.icon,
    };
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  return (
    <ExpenseContext.Provider value={{ expenses, setExpenses, addExpense, loading }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenses must be used within a ExpenseProvider");
  }
  return context;
};

export default ExpenseProvider;
