import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const EmptyList = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding:8,marginTop:10}}>
      <Text style={{ color: "#666666", fontSize: 22 }}>
        No items to display
      </Text>
    </View>
  )
}

export default EmptyList

const styles = StyleSheet.create({})