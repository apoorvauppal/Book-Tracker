import { useState } from 'react';
import { BASE_URL } from "../src/config";
import { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function ReadScreen() {
    const [books, setBooks] = useState([]);

    async function loadReadBooks() {
        try {
            const res = await fetch(`{BASE_URL}/api/books?status=read`);
            const data = await res.json();
            setBooks(data);
        } catch (err) {
            console.log("Failed to fetch read books", err);
        }
    }

    useEffect(() => {
        loadReadBooks();
    }, []);

    if (books.length === 0){
        return (
            <View style={styles.center}>
            <Text>No read books yet</Text>
            </View>
        );
    }

    return (
        <FlatList>
        </FlatList>
    )

    const styles = StyleSheet.create({
        card: {
            backgroundColo
        }
    })

}