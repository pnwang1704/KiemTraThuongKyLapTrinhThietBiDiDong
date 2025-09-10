import { SafeAreaView,View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from "react";
// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  const [operate, setOperate] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <View>
          <Text  style= {styles.title}>Máy tính</Text> 
      </View>
      <View >
      <Text style={styles.manhinh}>màn hình máy tính</Text>
      </View>

      <View style= {styles.banphim}>
      <View style={styles.so}>
      <TouchableOpacity style={styles.btnso}>1</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>2</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>3</TouchableOpacity>
      </View>
      <View style={styles.so}>
      <TouchableOpacity style={styles.btnso}>4</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>5</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>6</TouchableOpacity>
      </View>
      <View style={styles.so}>
      <TouchableOpacity style={styles.btnso}>7</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>8</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>9</TouchableOpacity>
      </View>
      <View style={styles.so}>
      <TouchableOpacity style={styles.btnso}>+</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>-</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>x</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>:</TouchableOpacity>
      <TouchableOpacity style={styles.btnso}>Xóa</TouchableOpacity>
      </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  title:{
    flex: 1,
    marginLeft: 67,
    fontWeight: "bold",
    justifyContent: 'center',
    fontSize: 50,

  },
  manhinh:{
    height:150,
    marginTop: 10,
    marginBottom:300,
    backgroundColor: "gray",
    justifyContent: "center",
    fontWeight:"bold",
    padding: 8,
  },
  so:{
    flex:1,
    flexDirection:"row",
    backgroundColor: '#ecf0f1',
    marginTop:-250
  },
  btnso:{
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 4,
    padding: 8,
    backgroundColor: "#fff",
    height:60,
    alignItems:"center"
    },
    banphim:{
      flex:1,
      height: 1000
    }
});
