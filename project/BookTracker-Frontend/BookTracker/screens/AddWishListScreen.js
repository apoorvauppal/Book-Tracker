import { useState } from 'react';
import { Alert } from 'react-native';

export default function AddWishlistScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [author, setAuthot] = useState('');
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
        <View></View>
    )

}