import { useState } from 'react';
import { View, Text, TextInput, Button, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

export default function AddBookScreen ({navigation}){
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState('tbr');
    const [rating, setRating] = useState('');
    const [comment, setComment] = useState('');
    const [cover, setCover] = useState(null);

    const router = useRouter();

    async function takePhoto(){
        const result = await ImagePicker.launchCameraAsync({ base64: true});
        if (!result.canceled) {
            setCover(`data:imagee/jpeg;base64,${result.assets[0].base64}`);
        }
    }

    async function saveBook(){
        const body = { title, author, status, rating: Number(rating), comment, coverImage: cover };

        try {
            await fetch('http://localhost:4000/api/books', {
                method: 'POST', 
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(body)
            });
            navigation.goBack();
        } catch (err){
            console.log('Failed to save book');
        }
    }

    return (
        <View className="flex-1 p-4 bg-white">
            <Text classname="font-bold text-lg">Add New Book</Text>

            <TextInput
            placeholder="Title"
            className="border p-2 mt-3"
            onChangeText={setTitle}
            />

            <TextInput
            placeholder="Author"
            className="border p-2 mt-3"
            onChangeText={setAuthor}
            />

            <Button title="Take Cover Photo" onPress={takePhoto}/>
            {cover && <Image source={{ uri: cover}} style={{ width: 100, height: 150, marginTop: 10 }}/>}

            <Button title="Save" onPress={saveBook}/>
        </View>
    ); 
}