import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const ExpenseItemCard = ({ item }) => {
  return (
    <View style={{backgroundColor:"#ffffff",marginLeft:15,marginRight:15, padding:20, flexDirection: 'row',justifyContent:'space-between',alignItems:'center',borderRadius:20, marginBottom:10}}>
     <View style={{flexDirection:'row',alignItems:'center'}}>
        <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#868686', justifyContent: 'center', alignItems: 'center'  }}>
            <Text >  {item.icon}</Text> 
        </View>

        <View>
            <Text style={{ color: "#000000", fontSize: 18, fontWeight: "bold", marginLeft: 15 }}>
                {item.title}
            </Text>
            <View style={{ backgroundColor: item.color, padding: 10, borderRadius: 20, marginLeft: 15 }} >
            <Text style={{ color: "#3a3a3a", fontSize: 14, fontWeight: "bold" }}>
                {item.category}
            </Text>
        </View>
        </View>


     </View>
        <View style={{ backgroundColor: "#ffffff", padding: 10, marginLeft: 5 }} >
            <Text style={{ color: "#000000", fontSize: 16, fontWeight: "bold" }}> {item.amount.toFixed(2)}</Text>
            <Text style={{ color: "#6d6d6d", fontSize: 14 }}>{item.date} </Text>
        </View>
      
    </View>
  )
}

export default ExpenseItemCard

const styles = StyleSheet.create({})