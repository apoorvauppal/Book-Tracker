import { useState } from 'react';

export default function AddWishlistScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [author, setAuthot] = useState('');
    const [comment, setComment] = useState('');

    async function saveWishlistBook() {
        if (!title.trim()) {
            Alert.aler
        }
    }
}