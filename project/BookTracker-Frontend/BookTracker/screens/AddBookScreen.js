import { useState } from 'react';
import 

export default function AddBookScreen ({navigation}){
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState('tbr');
    const [rating, setRating] = useState('');
    const [comment, setComment] = useState('');
    const [cover, setCover] = useState(null);

    async function takePhoto(){
        const result = await ImagePicker.launchCameraAsync({ base64: true});

    }
}