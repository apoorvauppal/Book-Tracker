import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddBookScreen from "./screens/AddBookScreen";
import BookDetailsScreen from "./screens/BookDetailsScreen";
import Tabs from "./Tabs";
import AddWishlistScreen from "./screens/AddWishlistScreen";

const Stack = createNativeStackNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name="Tabs" component={Tabs} />
                <Stack.Screen name="BookDetails" component={BookDetailsScreen} />
                <Stack.Screen name="AddBook" component={AddBookScreen} options={{ headerShown: true, title: "Add New Book",}} />
                <Stack.Screen name="AddWishlist" component={AddWishlistScreen} options={{ headerShown: true, title: "Add to Wishlist"}}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}