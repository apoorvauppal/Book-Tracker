// import { Button, View, FlatList, TouchableOpacity, Image, Text} from "react-native";
// import { useState, useEffect } from 'react';

// export default function HomeScreen({ navigation }) {
//     const [books, setBooks] = useState([]);

//     async function loadBooks() {
//         try{
//             const res = await fetch('http://localhost:4000/api/books');
//             const data = await res.json();
//             setBooks(data);
//         } catch (err) {
//             console.log('Failed to fetch books', err);
//         }
//     }

//     useEffect(() => {
//         const unsubscribe = navigation.addListener('focus', loadBooks);
//         return unsubscribe;
//     }, [navigation]);

//     return(
//         <View className="flex-1 p-4 bg-white">
//             <Button title="Add Book" onPress={() => navigation.navigate('AddBook')} />
            
//             <FlatList
//             data={books}
//             keyExtractor={(item) => item._id}
//             renderItem={({item}) => (
//                 <TouchableOpacity
//                 className="flex-row items-center p-3 border-b"
//                 onPress={() => navigation.navigate('BookDetails', {id: item._id})}
//                 >
//                 <Image
//                 source={{ uri: item.coverImage || 'https://via.placeholder.com/80'}}
//                 style={{ width: 60, height: 90, marginRight: 12, borderRadius: 6}}
//                 />
//                 <View>
//                     <Text className="text-lg font-bold">{item.title}</Text>
//                     <Text className="text-gray-500">{item.author}</Text>
//                 </View>
//                 </TouchableOpacity>

//             )}
//             />
//         </View>
//     );
// }


import { Button, View, FlatList, TouchableOpacity, Image, Text } from "react-native";
import { useState, useEffect } from "react";

export default function HomeScreen({ navigation }) {
  const [books, setBooks] = useState([]);

  async function loadBooks() {
    try {
      const res = await fetch("http://localhost:4000/api/books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.log("Failed to fetch books", err);
    }
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadBooks);
    return unsubscribe;
  }, [navigation]);

  return (
    <View className="flex-1 bg-white">

      {/* MAIN CONTENT */}
      <View className="flex-1 p-4">
        <Button title="Add Book" onPress={() => navigation.navigate("AddBook")} />

        <FlatList
          data={books}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="flex-row items-center p-3 border-b"
              onPress={() => navigation.navigate("BookDetails", { id: item._id })}
            >
              <Image
                source={{ uri: item.coverImage || "https://via.placeholder.com/80" }}
                style={{ width: 60, height: 90, marginRight: 12, borderRadius: 6 }}
              />

              <View>
                <Text className="text-lg font-bold">{item.title}</Text>
                <Text className="text-gray-500">{item.author}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* BOTTOM BAR */}
      <View
        style={{
          height: 70,
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          borderTopWidth: 1,
          borderColor: "#ddd",
          backgroundColor: "white",
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={{ fontSize: 14 }}>🏠 Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Read")}>
          <Text style={{ fontSize: 14 }}>📘 Read</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Wishlist")}>
          <Text style={{ fontSize: 14 }}>💛 Wishlist</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
