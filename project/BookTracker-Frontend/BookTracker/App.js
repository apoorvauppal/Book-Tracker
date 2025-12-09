import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddBookScreen from "./screens/AddBookScreen";
import HomeScreen from "./screens/HomeScreen";
import BookDetaislScreen from "./screens/BookDetailsScreen";
import ReadScreen from "./screens/ReadScreen";
import Tabs from "./Tabs";
import WishlistScreen from "./screens/WishListScreen";

const Stack = createNativeStackNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name="Tabs" component={Tabs} />
                <Stack.Screen name="AddBook" component={AddBookScreen} />
                <Stack.Screen name="BookDetails" component={BookDetaislScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    );
}