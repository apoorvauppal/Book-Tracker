import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddBookScreen from "./screens/AddBookScreen";
import HomeScreen from "./screens/HomeScreen";
import BookDetaislScreen from "./screens/BookDetailsScreen";

const Stack = createNativeStackNavigation();

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="AddBook" component={AddBookScreen} />
                <Stack.Screen name="BookDetails" component={BookDetaislScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    )
}