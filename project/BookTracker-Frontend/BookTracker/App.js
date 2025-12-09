import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddBookScreen from "./screens/AddBookScreen";
import BookDetaislScreen from "./screens/BookDetailsScreen";
import Tabs from "./Tabs";

const Stack = createNativeStackNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                
                <Stack.Screen name="Tabs" component={Tabs} />
                {/* <Stack.Screen name="AddBook" component={AddBookScreen} /> */}
                <Stack.Screen name="BookDetails" component={BookDetaislScreen} />
                <Stack.Screen 
  name="AddBook" 
  component={AddBookScreen}
  options={{ 
    headerShown: true,
    title: "Add New Book"
  }} 
/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}