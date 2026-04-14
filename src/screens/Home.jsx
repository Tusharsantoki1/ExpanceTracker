import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import EmptyList from '../components/EmptyList';
import ExpenseItemCard from '../components/ExpenseItemCard';
import { useExpenses } from '../context/ExpenseContext';


export const expensesData = [
  {
    id: "1",
    icon: "🛒",
    title: "Grocery Shopping",
    category: "Food",
    amount: 250.0,
    date: "2025-09-06",
    color: "#FFD700", // Yellow
  },
  {
    id: "2",
    icon: "🚕",
    title: "Uber to Airport",
    category: "Transportation",
    amount: 200.0,
    date: "2025-09-06",
    color: "#FFA07A", // Light Salmon
  },
  {
    id: "3",
    icon: "🍔",
    title: "Dinner",
    category: "Food",
    amount: 120.0,
    date: "2025-09-05",
    color: "#FF6347", // Tomato
  },
  {
    id: "4",
    icon: "🎬",
    title: "Movie Night",
    category: "Entertainment",
    amount: 300.0,
    date: "2025-09-04",
    color: "#9370DB", // Purple
  },
  {
    id: "5",
    icon: "🛍️",
    title: "Clothing",
    category: "Shopping",
    amount: 1500.0,
    date: "2025-09-03",
    color: "#20B2AA", // Teal
  },
  {
    id: "6",
    icon: "💡",
    title: "Electricity Bill",
    category: "Bills",
    amount: 800.0,
    date: "2025-09-02",
    color: "#FFA500", // Orange
  },
  {
    id: "7",
    icon: "🏥",
    title: "Doctor Visit",
    category: "Health",
    amount: 500.0,
    date: "2025-09-01",
    color: "#FF4500", // Red Orange
  },
  {
    id: "8",
    icon: "📚",
    title: "Books",
    category: "Education",
    amount: 350.0,
    date: "2025-08-30",
    color: "#4682B4", // Steel Blue
  },
  {
    id: "9",
    icon: "☕",
    title: "Coffee",
    category: "Food",
    amount: 80.0,
    date: "2025-08-29",
    color: "#8B4513", // Brown
  },
  {
    id: "10",
    icon: "✈️",
    title: "Flight Ticket",
    category: "Travel",
    amount: 4500.0,
    date: "2025-08-28",
    color: "#1E90FF", // Blue
  },
];

const Home = ({ navigation }) => {
    const { expenses } = useExpenses();
    const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);  
    return (
        <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>

            {/* <Button onPress={() => navigation.navigate('Profile')} title="Profile" /> */}

            <View style={styles.container}>
                <Text style={{ color: "#000000", fontWeight: "bold", fontSize: 40 }} > How are you </Text>
                <Text style={{ color: "#666666", marginTop: 1, fontSize: 20,justifyContent:"center",alignItems:"center" }}>
                    Track your expenses 
                </Text>
            </View>

            <View style={styles.containerb}>
                <Text style={{ color: "#aaaaaa", fontSize: 20, fontWeight: "bold" }}>
                    Total Kharcho
                </Text>
                <Text style={{ color: "#ffffff", fontSize: 30, fontWeight: "bold" }}>
                    ₹ {totalExpense.toFixed(2)}
                </Text>

            </View>

            <FlatList data={expenses}
                renderItem={({ item }) => <ExpenseItemCard item={item} />}
                keyExtractor={(item)=>item.id}
                contentContainerStyle={{ paddingBottom: 20 }}
                ListEmptyComponent={<EmptyList />}
            />


        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        padding: 10,
        paddingTop: 10,
        marginLeft: 15,
        alignItems:"center",
        justifyContent:"center",
        paddingBottom: 10,
    },
    containerb: {
        backgroundColor: "#000000",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 15,
        marginRight: 15,
        borderRadius: 30,
        padding: 10,
        paddingTop: 10,
    }
})