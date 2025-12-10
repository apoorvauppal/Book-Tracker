import { useState, useCallback } from 'react';
import { BASE_URL } from "../src/config";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

export default function ReadScreen() {
    const [books, setBooks] = useState([]);
    const navigation = useNavigation();

    async function loadReadBooks() {
        try {
            const res = await fetch(`${BASE_URL}/api/books?status=read`);
            const data = await res.json();
            setBooks(data);
        } catch (err) {
            console.log("Failed to fetch read books", err);
        }
    }

    useFocusEffect(
        useCallback(() => {
        loadReadBooks(); // runs every time the screen comes into focus
  }, [])
);

    if (books.length === 0){
        return (
            <View style={styles.center}>
            <Text>No read books yet</Text>
            </View>
        );
    }

    return (
        <FlatList
        data={books}
        keyExtractor={(item) => item._id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (

            <TouchableOpacity
            onPress = {() => navigation.navigate("BookDetails", {id: item._id.toString()})}
            >


            <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.author}>{item.author}</Text>

            {item.rating && (
                <Text style={styles.rating}>⭐ {item.rating}/5</Text>
            )}

            {item.comment && (
                <Text style={styles.comment}>{item.comment}</Text>
            )}
            </View>
            </TouchableOpacity>

        )}
        />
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
    title: {
        fontSize: 18,
        fontWeight: "bold",
    },
    author: {
        color: "#666",
        marginBottom: 4,
    },
    rating: {
        marginTop: 6,
        fontWeight: "600",
    },
    comment: {
        marginTop: 6,
        color: "#444",
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
        })

    