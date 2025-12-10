import { useEffect, useState } from 'react';
import { Text, View, Image, Button, ScrollView } from 'react-native';
import { BASE_URL } from "../src/config";

export default function BookDetailsScreen({ route, navigation }){
    const { id } = route.params;
    const [book, setBook] = useState(null);

    async function loadBook() {
        const res = await fetch(`${BASE_URL}/api/books/${id}`);
        const data = await res.json();
        setBook(data);
    }

    useEffect(() => {loadBook(); }, []);

    if (!book) return <Text style={{ padding: 20}}>Loading...</Text>

    return (
    <ScrollView style={{ flex: 1, backgroundColor: "white" }}>

        <View style={{ flex: 1, padding: 16, backgroundColor: "white", alignItems: "center" }}>
            <Image
            source={{ uri: book.coverImage || 'https://via.placeholder.com/120'}}
            style={{ width: 160, height: 240, borderRadius: 12, marginBottom: 20, resizeMode: "cover", marginTop: 100,}}
            />

            <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>
                {book.title}
            </Text>            

            {book.author &&
            <Text style={{ marginTop: 6, color: "#666", fontSize: 16 }}>by {book.author}</Text>
            }

            {book.rating && (
                <Text style={{ marginTop: 12, fontSize: 18, fontWeight:"600"}}>⭐ {book.rating}/5</Text>
            )}

            {book.comment && (
                <Text style={{marginTop: 12, fontSize:16, xolor: "#444", paddingHorizontal: 10, 
                    textAlign: "center"
                }}>{book.comment}</Text>
            )}

            {book.status !== "read" && (
                <Button
                title="Mark as Read"
                onPress={async() => {
                    await fetch(`${BASE_URL}/api/books/${id}`, {
                        method: "PUT",
                        headers: {"Content-Type": "application/json"},
                        body: JSON.stringify({ status: "read"}),
                    });
                    navigation.goBack();
                }}
                />
            )}

            <View
            style={{ height: 12}}/>

            <Button title="Delete" color="red" onPress={async () => {
                await fetch(`${BASE_URL}/api/books/${id}`,
                    { method: "DELETE" });
                navigation.goBack();
            }}/>
        </View>
        </ScrollView>

    );
}