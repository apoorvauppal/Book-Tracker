import { View, Text } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white", 
      }}
    >
      <Text style={{ color: "black", fontSize: 20 }}>
        Hello from BookTracker!
      </Text>
    </View>
  );
}
