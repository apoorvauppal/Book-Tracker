import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import ReadScreen from "./screens/ReadScreen";
import WishlistScreen from "./screens/WishListScreen";
import { Text } from 'react-native';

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
            component={HomeScreen}
            options={{ tabBarLabel: "Home" }}
            />

            <Tab.screen
            name="Home"
            component={HomeScreen}
            options={{ tabBarLabel: "Home" }}
            />


        </Tab.Navigator>
    )
}