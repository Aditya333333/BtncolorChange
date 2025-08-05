


import { useState } from 'react';
import { StatusBar, StyleSheet, TouchableOpacity, Text, View } from 'react-native';

function App() {
  const [backgroundChange,setBackgroundChange] = useState('#ffffff');
  const generateColor = () =>{
    const hexRange = "0123456789ABCDEF"
     let color = "#"
     for (let i = 0; i < 6; i++) {
      color += hexRange[Math.floor(Math.random()*16)]
    
      
     }
     setBackgroundChange(color)
  }
  return (
    <>
    <StatusBar backgroundColor={"backgroundChange"}/>
    <View style ={[styles.container,{backgroundColor:backgroundChange}]}>
        <TouchableOpacity onPress={generateColor}>
         <View style ={styles.actionBtn}>
           <Text style ={styles.actionBtnTxt}>press me</Text>
         </View>
        </TouchableOpacity>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems:'center',
    justifyContent:'center'
  },
  actionBtn:{
  borderRadius:12,
  paddingVertical:10,
  paddingHorizontal:40,
  backgroundColor:"#6A1B4D"

  },
  actionBtnTxt:{
    fontSize:24,
   color:'#FFFFFF',
  textTransform:"uppercase"
  }
});

export default App;
