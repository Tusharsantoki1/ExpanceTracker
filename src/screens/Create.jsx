import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useExpenses } from '../context/ExpenseContext';
import { category as categories } from './constant';

const Create = ({navigation,route}) => {
    const { addExpense } = useExpenses();
    const defaultCategory = categories.find((item) => item.name === "Food") || categories[0];

    const [amount, setAmount] = useState("");
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState(defaultCategory);

    React.useEffect(() => {
        if(route.params?.category){

                console.log("Selected Category:", route.params.category);
                setCategory(route.params.category);

        }
    }, [route.params?.category])


   const  handelCategory=()=>{
        
        navigation.navigate("Category") 
    }

    return (
        <View>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={{ fontSize: 20, fontWeight: "bold" }}> Add new expense </Text>
                <Text style={{ fontSize: 16, marginTop: 5, marginBottom: 30 }}>Enter the expense details </Text>

                <View>
                    <Text>
                        Enter Amount
                    </Text>
                    <TextInput
                        placeholder="Enter amount"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={(text) => setAmount(text)}
                        style={{ backgroundColor: "#ffffff", padding: 10, marginTop: 5, marginBottom: 5, borderRadius: 10, borderWidth: 1, borderColor: "#cccccc" }}
                    />

                </View>
                <View>
                    <Text>
                        Title
                    </Text>
                    <TextInput
                        placeholder="Enter title"
                        value={title}
                        onChangeText={(text) => setTitle(text)}
                        style={{ backgroundColor: "#ffffff", padding: 10, marginTop: 5, marginBottom: 5, borderRadius: 10, borderWidth: 1, borderColor: "#cccccc" }}
                    />
                </View>

                <View>
                    <Text>
                        Category
                    </Text>
                    <Pressable onPress={handelCategory} style={{ backgroundColor: "#ffffff", padding: 10, marginTop: 5, marginBottom: 5, borderRadius: 10, borderWidth: 1, borderColor: "#cccccc" , justifyContent: "space-between",flexDirection:"row",alignItems:"center"  }} >
                        <View style={{  flexDirection: "row", alignItems: "center" }}>
                            <Text>{category.icon || "🍔"}</Text>
                            <Text>{category.name || "Food"}</Text>
                        </View>
                        <Text>
                            &gt;
                        </Text>
                        
                    </Pressable>
                </View>


                <Pressable style={{ backgroundColor: "#000000", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 20 }}
                    onPress={() => {
                        if (!amount || !title || !category.name) {
                            alert("Please enter all details");
                            return;
                        }
                        addExpense({
                            amount,
                            title,
                            category,
                            date: new Date().toISOString().split("T")[0],
                        });
                        setAmount("");
                        setTitle("");
                        setCategory(defaultCategory);
                        navigation.navigate("Home");
                    }}
                >

                    <Text style={{ color: "#ffffff", fontSize: 18, fontWeight: "bold" }}>Add Expense</Text>
                </Pressable>


            </ScrollView>
        </View>



    )
}

export default Create

const styles = StyleSheet.create({})
