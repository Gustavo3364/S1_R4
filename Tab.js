import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "./src/pages/Home";
import Sobre from "./src/pages/Sobre";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const Tab = createBottomTabNavigator();

export default function App() {
  
  return (
    <NavigationContainer>
      <Tab.Navigator 
      ScreenOptions={{
          tabBarActiveTintColor: "purple",
          tabBarInactiveTintColor: "black",
          tabBarStyle: {
            backgroundColor: "#fff",
            height: 50,
            position: "absolute",
            bottom: 20,
            right: 20,
            left: 20,
            borderTopEndRadius: 15,
            borderTopColor: "transparent",
            padding: 10,
            shadowColor: "purple",
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.30,
            shadowRadius: 4.65,
            elevation: 8
          }
        }}>
        
        <Tab.Screen 
        name="Home" 
        component={Home}
        options={{
          tabBarIcon: ({ size, color}) => {
            return <FontAwesome size={size} color={color} name="home"/>
          },
          title: '',
          headerShown: false
        }} 
        />
        <Tab.Screen name="Sobre" component={Sobre} />
      </Tab.Navigator>
             
    </NavigationContainer>
  );
}
