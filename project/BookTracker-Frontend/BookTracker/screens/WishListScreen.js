import { View, Text, TouchableOpacity, FlatList, StyleSheet
 } from 'react-native';
import { useCallback, useState } from 'react';
import { BASE_URL } from '../src/config';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

export default function WishlistScreen({ navigation }) {
    const [books, setBooks] = useState([])
    const nav = useNavigation();

    async function loadWishlist() {
        try {
            const res = await fetch(`${BASE_URL}/api/books?status=wishlist`);
            const data = await res.json();
            setBooks(data);
        } catch (err) {
            console.log("Failed to fetch wishlist books", err);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadWishlist();
        }, [])
    );


    return (
        <View style={{ flex: 1 }}>
            {books.length === 0 ? (
                <View style={styles.center}>
                    <Text>No Wishlist books yet</Text>
                </View>
            ) : (
            <FlatList
                data={books}
                keyExtractor={(item) => item._id.toString()}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (

                        <TouchableOpacity
                            onPress={() => navigation.navigate("BookDetails", { id: item._id })} // ✅ navigate to details
                        ><

                    <View style={styles.card}>
                        <Text style={styles.title}>{item.title}</Text>
                        {item.author && <Text style={styles.author}>{item.author}</Text>}
                        {item.comment && <Text style={styles.comment}>{item.comment}</Text>}
                    </View>
                    /TouchableOpacity>
                )}
            />
            )}
            
            <TouchableOpacity
                onPress={() => navigation.navigate("AddWishlist")}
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

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    title: { fontSize: 18, fontWeight: "bold" },
    author: { color: "#666", marginBottom: 4 },
    comment: { marginTop: 6, color: "#444" },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
