import AddBookScreen from "./screens/AddBookScreen";
import HomeScreen from "./screens/HomeScreen";
import BookDetaislScreen from "./screens/BookDetailsScreen";
import ReadScreen from "./screens/ReadScreen";
import WishlistScreen from "./screens/WishListScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="AddBook" component={AddBookScreen} />
                <Stack.Screen name="BookDetails" component={BookDetaislScreen} />
                <Stack.Screen name="Read" component={ReadScreen} />
                <Stack.Screen name="Wishlist" component={WishlistScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    );
}