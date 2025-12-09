import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import ReadScreen from "./screens/ReadScreen";
import WishlistScreen from "./screens/WishListScreen";

const Tab = createBottomTabNavigator();

export default function Tabs() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.screen
            name="Home"
            component={HomeScreen}
            options={{ tabBarLabel: "Home" }}
            />

            <Tab.screen
            name="Read"
            component={ReadScreen}
            options={{ tabBarLabel: "Read" }}
            />

            <Tab.screen
            name="Wishlist"
            component={WishlistScreen}
            options={{ tabBarLabel: "Wishlist" }}
            />


        </Tab.Navigator>
    )
}