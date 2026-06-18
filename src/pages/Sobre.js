// import React, { useState } from "react";
// import { StatusBar } from "expo-status-bar";
// import {
//   StyleSheet,
//   Text,
//   ImageBackground,
//   Pressable,
// } from "react-native";

// import { useNavigation } from "@react-navigation/native";

// export default function Home() {
//   const navigation = useNavigation();
//   return (
//     <ImageBackground
//       source={{
//         uri: "https://static.vecteezy.com/ti/vetor-gratis/p1/4466301-ilustracao-fundo-azul-claro-design-branco-e-fundo-azul-design-limpo-e-moderno-design-vetor.jpg",
//       }}
//       style={styles.container}
//     >
//       <Text style={styles.titulo}>Seja Bem Vindo!</Text>

//       <Pressable
//         style={styles.button}
//         onPress={() => navigation.navigate("Sobre")}
//       >
//         <Text>Sobre</Text>
//       </Pressable>

//       <Pressable
//         style={styles.button}
//         onPress={() => navigation.navigate("Cadastro")}
//       >
//         <Text>Cadastro</Text>
//       </Pressable>

//       <StatusBar style="auto" />
//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center"
//   },

//   titulo: {
//     fontSize: 30,
//     color: "#3b5998",
//     marginBottom: 60,
//     textAlign: "center",
//   },

//   button: {
//      padding: 12,
//      marginLeft: 130,
//      alignItems: "center",
//     justifyContent: "center",
//     height: 40,
//     width: 150,
//     borderRadius: 20,
//     backgroundColor: "#77c1f9ff",
//     margin: 10
//   },


//   ImageBackground: {
//     display: "flex",
//   },
// });
