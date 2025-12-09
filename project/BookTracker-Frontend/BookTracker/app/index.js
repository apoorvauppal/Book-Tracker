import { Button, View, FlatList, TouchableOpacity, Image, Text} from "react-native";
import { useState, useEffect } from 'react';
import { useRouter } from "expo-router";

export default function Index() {
    const [books, setBooks] = useState([]);
    const router = useRouter();

    async function loadBooks() {
        try{
            const res = await fetch('http://localhost:4000/api/books');
            const data = await res.json();
            setBooks(data);
        } catch (err) {
            console.log('Failed to fetch books', err);
        }
    }

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', loadBooks);
        return unsubscribe;
    }, [navigation]);

    return(
        <View className="flex-1 p-4 bg-white">
            <Button title="Add Book" onPress={() => navigation.navigate('AddBook')} />
            
            <FlatList
            data={books}
            keyExtractor={(item) => item._id}
            renderItem={({item}) => (
                <TouchableOpacity
                className="flex-row items-center p-3 border-b"
                onPress={() => navigation.navigate('BookDetails', {id: item._id})}
                >
                <Image
                source={{ uri: item.coverImage || 'https://via.placeholder.com/80'}}
                style={{ width: 60, height: 90, marginRight: 12, borderRadius: 6}}
                />
                <View>
                    <Text className="text-lg font-bold">{item.title}</Text>
                    <Text className="text-gray-500">{item.author}</Text>
                </View>
                </TouchableOpacity>

            )}
            />
        </View>
    );
}