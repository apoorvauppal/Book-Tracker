import { useEffect, useState } from 'react';
import { Text, View, Image, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function BookDetails({ route, navigation }){
    const { id } = useLocalSearchParams();
    const [book, setBook] = useState(null);
    const router = useRouter();

    async function loadBook() {
        const res = await fetch(`http://localhost:4000/api/books/${id}`);
        const data = await res.json();
        setBook(data);
    }

    useEffect(() => {
        loadBook(); 
    }, []);

    if (!book) return <Text>Loading...</Text>

    return (
        <View className="flex-1 p-4 bg-white">
            <Image
            source={{ uri: book.coverImage || 'https://via.placeholder.com/120'}}
            style={{ width: 120, height: 180}}
            />

            <Text className="text-2x1 font-bold mt-3">{book.title}</Text>
            <Text className="text-gray-500">{book.author}</Text>

            <Button title="Delete" color="red" onPress={ async () => {
                await fetch(`http://localhost:4000/api/books/${id}`, { method: 'DELETE'});
                navigation.goBack();
            }}/>
        </View>
    );
}