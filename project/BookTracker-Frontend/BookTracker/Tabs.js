import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import ReadScreen from "./screens/ReadScreen";
import WishlistScreen from "./screens/WishListScreen";

const Tab = createBottomTabNavigator();

export default function Tabs() {
    return (
        <Tab.Navigator 
        screenOptions={{ headerShown: false }}>
            <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{ tabBarLabel: "Home" }}
            />

            <Tab.Screen
            name="Read"
            component={ReadScreen}
            options={{ tabBarLabel: "Read" }}
            />

            <Tab.Screen
            name="Wishlist"
            component={WishlistScreen}
            options={{ tabBarLabel: "Wishlist" }}
            />


        </Tab.Navigator>
    )
}