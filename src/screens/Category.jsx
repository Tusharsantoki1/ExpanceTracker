import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { category } from './constant.js';



 
const Category = ({navigation}) => {

    const renderItem = ({ item }) => (
        <Pressable style={{ backgroundColor: "white", flex: 1, margin: 5, padding: 20, borderRadius: 10, justifyContent: "center", alignItems: "center" }} onPress={() => { console.log(`Selected category: ${item.name}`); navigation.popTo("BottomTabs",{
            screen:"Create",
            params:{ category: item}
        }) }} >
            <Text style={{ fontSize: 30 }}>{item.icon}</Text>
            <Text style={{ marginTop: 10, fontSize: 16 }}>{item.name}</Text>
        </Pressable>
    );

   
    return (
        <View>
            <View>
                <Pressable style={{width: 30, height: 30 }} onPress={()=>navigation.goBack()}    >
                    <Text style={{fontSize: 30,fontWeight:"bold"}} > X</Text>
                </Pressable>
                <Text style={{ color: "#000000", paddingLeft: 10, fontWeight: "bold", fontSize: 30, marginBottom: 10 }}>
                    Select Category
                </Text>
                <Text   style={{ color: "#666666", paddingLeft: 10,fontSize: 16, marginBottom: 20 }}>
                   Select a category that best describes what you spent on.
                </Text>
                

            </View>

            <FlatList
                data={category}
                renderItem={renderItem}
                keyExtractor={(item) => item.name}
                numColumns={2}
                contentContainerStyle={{ paddingHorizontal: 10 }}
            />

        </View>
    )
}

export default Category

const styles = StyleSheet.create({})