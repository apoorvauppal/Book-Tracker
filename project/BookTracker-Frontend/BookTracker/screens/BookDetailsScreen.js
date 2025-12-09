import { useEffect, useState } from 'react';
import { Text, View, Image, Button } from 'react-native';
import { BASE_URL } from "../src/config";

export default function BookDetailsScreen({ route, navigation }){
    const { id } = route.params;
    const [book, setBook] = useState(null);

    async function loadBook() {
        // const res = await fetch(`${BASE_URL}/api/books/${id}`);
        await fetch(`${BASE_URL}/api/books/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "read" }),
        });
        const data = await res.json();
        setBook(data);
    }

    useEffect(() => {loadBook(); }, []);

    if (!book) return <Text>Loading...</Text>

    return (
        <View className="flex-1 p-4 bg-white">
            <Image
            source={{ uri: book.coverImage || 'https://via.placeholder.com/120'}}
            style={{ width: 120, height: 180}}
            />

            <Text className="text-2x1 font-bold mt-3">{book.title}</Text>
            <Text className="text-gray-500">{book.author}</Text>


            {book.status !== "read" && (
                <Button
                title="Mark as Read"
                onPress={async() => {
                    await fetch(`{BASE_URL/api/books/$id}`, {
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
                await fetch(`${BASE_URL}/api/books/${id}`, { method: "DELETE" });
                navigation.goBack();
            }}/>
        </View>
    );
}