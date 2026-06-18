import { useEffect, useState } from "react"
import axios from "axios"

import {View, Text, FlatList, StyleSheet, Image} from "react-native";

export default function App() {
      const [personagens, setPersonagens] = useState([ ])

      

      async function fetchPersonagens() {
        try {
          const response = await axios.get("https://dragonball-api.com/api/characters");
          setPersonagens(response.data.items);
          console.log(response.data);

        } catch (error) {
          console.log("Erro ao buscar Personagem!")
          
        }
      }

      useEffect(() => {fetchPersonagens()}, [])


  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dragon Ball </Text>
      <FlatList
      data={personagens}
      keyExtractor={(item) => String(item.id)}
      renderItem={({item}) => ( 
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
           <Text style={styles.ki}>Poder: {item.ki}</Text>
            <Text style={styles.race}>Raça: {item.race}</Text>
             <Text style={styles.gender}>Genêro: {item.gender}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Image style={styles.image} source={{uri: item.image}}/> 
        </View>
        
  )}
      />
    </View>
    
   
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "black"
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    color: "white",
    textAlign: "center"
  },

   ki: {
    fontSize: 18,
    fontWeight: "bold"
    
  },

   race: {
    fontSize: 18,
    fontWeight: "bold",
    
  },

   gender: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },


  card:{
    backgroundColor: "#ddd",
    padding: 20,
    borderRadius: 10,
    marginBottom: 5,
    alignItems: "center"
  },

  name: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },

  description: {
    fontSize: 18,
    fontStyle:"italic",
    color: "black",
    fontFamily: "Open Sans"
  },

    image: {
      width: 250,
      height: 675,
      marginTop: 20

    },

   
  })


