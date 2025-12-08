import React from 'react';
import { useState } from 'react';

export default function HomeScreen({ navigation }) {
    const [books, setBooks] = useState([]);

    async function loadBooks() {
        try{
            const res = await fetch('http')
        }
    }

}