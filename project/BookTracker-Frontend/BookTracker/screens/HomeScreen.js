import { Button, View, FlatList, TouchableOpacity, Image, Text } from "react-native";
import { useState, useEffect } from "react";
import { BASE_URL } from "../src/config";

export default function HomeScreen({ navigation }) {
  const [books, setBooks] = useState([]);

  async function loadBooks() {
    try {
      const res = await fetch(`${BASE_URL}/api/books`);
      const data = await res.json();
      console.log("BOOKS RESPONSE:", data);
      if (!Array.isArray(data)) {
      console.log("❌ /api/books is NOT returning an array");
      return;
    }
      const recent = data.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0,5);
      setBooks(recent);
    } catch (err) {
      console.log("Failed to fetch books", err);
    }
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadBooks);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: "white", position: "relative" }}>

      <View style={{ flex: 1, padding: 16 }}>

        <FlatList
          data={books}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                padding: 12,
                borderBottomWidth: 1,
                borderColor: "#ddd",
              }}              
              onPress={() => navigation.navigate("BookDetails", { id: item._id.toString() })}
            >
              <Image
                source={{ uri: item.coverImage || "https://via.placeholder.com/80" }}
                style={{ width: 60, height: 90, marginRight: 12, borderRadius: 6 }}
              />

              <View>
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                  {item.title}
                </Text>
                <Text style={{ color: "#666" }}>{item.author}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
      <TouchableOpacity
      onPress={() => navigation.navigate("AddBook")}
      style={{
        position: "absolute",
        bottom: 30,
        right: 20,
        backgroundColor: "#000",
        width: 60,
        height: 60, 
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5, 
        zIndex: 99,
      }}
      >
      <Text style={{ color: "white", fontSize: 32 }}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}
