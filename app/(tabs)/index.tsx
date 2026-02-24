
import { StyleSheet, Text, View } from 'react-native';



export default function HomeScreen() {
  const styles = StyleSheet.create({
    container: {
      padding: 20,
      marginTop: 50,
      backgroundColor: "#ab9bb0d",
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      height: "100%",
  },
  insideContainer:{
    padding: 10,
    justifyContent: "center",
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
    height: "50%",
    width: "70%",


  },
  name: {
    color: "black",
    fontWeight: "bold",
    fontSize: 40,
    textAlign: "center",

  
   
  },
  program: {
    color: "black",
    fontWeight: "regular",
    fontSize: 20,
  },


});
 return (
  <View style={styles.container}>
    <View style={styles.container}>
      <Text style={styles.name}>Leo Gemark Llorando</Text>
      <Text style={styles.program}>BSIS - 2A </Text>
    </View>
    
  </View>

 );
    
}


