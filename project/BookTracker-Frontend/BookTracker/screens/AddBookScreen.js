import { useState } from 'react';
import { View, Text, TextInput, Button, Image, Alert, TouchableOpacity } from 'react-native';
import { BASE_URL } from "../src/config";
import * as ImagePicker from 'expo-image-picker';

export default function AddBookScreen ({navigation}){
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState('tbr');
    const [rating, setRating] = useState('');
    const [comment, setComment] = useState('');
    const [cover, setCover] = useState(null);

    async function takePhoto(){
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        
        if(permission.status !== 'granted'){
            alert("Camera permission is required");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            base64: true,
            quality: 0.7,
        });

        if(!result.canceled){
            setCover(`data:image/jpeg;base64,${result.assets[0].base64}`);
        }
    }

    async function saveBook(){
        if (!title.trim()) {
            Alert.alert("Missing Title", "Please enter a book title.");
            return;
        }

        const newBook = {
            title, 
            author,
            status,
            comment,
            coverImage: cover,
        };

        if(rating) {
            newBook.rating = Number(rating);
        }

        try {
            const res = await fetch(`${BASE_URL}/api/books`, {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(newBook),
            });

            if (!res.ok) throw new Error("Failed to save");
            navigation.goBack();
        } catch (err){
            console.error(err);
            Alert.alert("Error", "Failed to save book");
        }
    }

    return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "white" }}>
            
        <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Title *</Text>
        
        <TextInput
        value={title}
        onChangeText={setTitle}
        style={{
            borderWidth: 1,
            borderColor: "#ccc", 
            borderRadius: 8,
            padding: 10,
            marginBottom: 16,
        }}
        placeholder="Book title"
        placeholderTextColor="#888"
        />

        <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Author</Text>
        
        <TextInput
        value={author}
        onChangeText={setAuthor}
        style={{
            borderWidth: 1,
            borderColor: "#ccc", 
            borderRadius: 8,
            padding: 10,
            marginBottom: 16,
        }}
        placeholder="Author name"
        placeholderTextColor="#888"
        />

        <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Comment</Text>
        
        <TextInput
        value={comment}
        onChangeText={setComment}
        style={{
            borderWidth: 1,
            borderColor: "#ccc", 
            borderRadius: 8,
            padding: 10,
            marginBottom: 16,
        }}
        placeholder="Notes about the book"
        placeholderTextColor="#888"
        />

        <Text style={{ fontWeight: "bold", marginBottom: 4}}>
            Rating (1-5)
        </Text>

        <TextInput 
        value={rating}
        onChangeText={setRating}
        keyboardType="number-pad"
        maxLength={1}
        style={{
            borderWidth: 1, 
            borderColor: "#ccc", 
            borderRadius: 8, 
            padding: 10, 
            marginBottom: 16,
        }}
        placeholder="1-5"
        placeholderTextColor="#888"
        />


        <TouchableOpacity
        onPress={takePhoto}
        style={{
            backgroundColor: "#eee",
            padding: 10,
            borderRadius: 10,
            marginBottom: 16, 
            alignItems: "center"
        }}
        >



        <Text>Take Cover Photo</Text>
        </TouchableOpacity>

        <Text style={{ fontWeight: "bold", marginBottom: 8}}>Status</Text>

        <View style={{ flexDirection: "row", marginBottom: 16}}>
            <TouchableOpacity
            onPress={() => setStatus("tbr")}
            style={{
                flex:1,
                padding:10,
                borderRadius: 8,
                marginRight: 8,
                backgroundColor: status === "tbr" ? "#000" : "#eee",
                alignItems: "center",
            }}
            >
                <Text style={{ color: status === "tbr" ? "white" : "black"}}>To Be Read</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => setStatus("read")}
                style={{
                flex: 1,
                padding: 10,
                borderRadius: 8,
                backgroundColor: status === "read" ? "#000" : "#eee",
                alignItems: "center",
                }}
            >
            <Text style={{ color: status === "read" ? "white" : "black" }}>
                Read
            </Text>

            </TouchableOpacity>

        </View>


        {cover && (
            <Image 
            source={{ uri: cover }}
            style={{ width: 120, height: 180, borderRadius: 8, marginBottom: 16}}
            />
        )}
        
        <TouchableOpacity 
        onPress={saveBook}
        style={{
            backgroundColor: "black",
            padding:15,
            borderRadius: 10,
            alignItems: "center",
        }}
        >
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
          Save Book
        </Text>
            </TouchableOpacity> 

        
        </View>
    ); 
}