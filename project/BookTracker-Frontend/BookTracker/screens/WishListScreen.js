import { View, Text } from 'react-native';
import { useState } from 'react';

export default function WishlistScreen({ navigation }) {
    const [books, setBooks] = useState([])

    async function loadWishlist() {
        try {
            const res = await fetch(`${BASE_URL}/api/books?status=wishlist`)
        }
    }
}