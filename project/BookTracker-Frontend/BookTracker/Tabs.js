import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import ReadScreen from "./screens/ReadScreen";
import WishlistScreen from "./screens/WishListScreen";
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();

export default function Tabs() {
    return (
        <Tab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarShowLabel: false,
            tabBarIcon: ({ color }) => {
            let emoji = "❓";

            if (route.name === "Home") emoji = "🏠";
            if (route.name === "Read") emoji = "📘";
            if (route.name === "Wishlist") emoji = "💛";

            return <Text style={{ fontSize: 24 }}>{emoji}</Text>;
            },
        })}
        >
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