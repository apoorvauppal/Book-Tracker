import { useState } from 'react';
import { Alert, Text, View, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { BASE_URL } from '../src/config';

export default function AddWishlistScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [comment, setComment] = useState('');

    async function saveWishlistBook() {
        if (!title.trim()) {
            Alert.alert("Missing Title", "Please enter a book title.");
            return;
        }

        const newBook = { 
            title, 
            author, 
            comment, 
            status: 'wishlist',
        };

        try { 
            const res = await fetch(`${BASE_URL}/api/books`, {
                method: "POST", 
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(newBook),
            });

            const data = await res.json();

            if (!res.ok) {
                console.log("Backend error:", data);
                throw new Error(data.error || "Failed to save");
            }

            navigation.goBack();
        } catch (err) {
            console.error(err);
            Alert.alert("Error", err.message);
        }

    }

    return (

                <ScrollView 
            style={{ flex: 1, backgroundColor: "white" }}
            contentContainerStyle={{ padding: 100, paddingHorizontal: 15, paddingBottom: 40 }}
        >

            <Text style={{
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30
}}>
    Add to Wishlist
</Text>

            <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Title *</Text>
            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Book title"
                placeholderTextColor="#888"
                style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 20 }}
            />

            <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Author</Text>
            <TextInput
                value={author}
                onChangeText={setAuthor}
                placeholder="Author name"
                placeholderTextColor="#888"
                style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 20 }}
            />

            <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Comment</Text>
            <TextInput
                value={comment}
                onChangeText={setComment}
                placeholder="Notes about the book"
                placeholderTextColor="#888"
                style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 20, minHeight: 80, textAlignVertical: "top" }}
            />

            <View style={{height:20}}/>

            <TouchableOpacity
                onPress={saveWishlistBook}
                style={{ backgroundColor: "black", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10, }}
            >
                <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>Save</Text>
            </TouchableOpacity>
        {/* </View> */}
        </ScrollView>
    );
}
