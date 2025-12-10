import { View, Text } from 'react-native';
import { useCallback, useState } from 'react';
import { BASE_URL } from '../src/config';
import { useFocusEffect } from '@react-navigation/native';

export default function WishlistScreen({ navigation }) {
    const [books, setBooks] = useState([])

    async function loadWishlist() {
        try {
            const res = await fetch(`${BASE_URL}/api/books?status=wishlist`);
            const data = await res.json();
            setBooks(data);
        } catch (err) {
            console.log("Failed to fetch wishlist books", err);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadWishlist();
        }, [])
    );

    if ( books.length === 0) {
        return ( 
            <View style={styles.center}>
                <Text>No Wishlist books yet</Text>
            </View>
        )
    }
}