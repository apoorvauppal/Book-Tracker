import { useState } from 'react';
import { BASE_URL } from "../src/config";

export default function ReadScreen() {
    const [books, setBooks] = useState([]);

    async function loadReadBooks() {
        try {
            const res = await fetch(`{BASE_URL}/api/books?status=read`);
            const data = await res.json();
            setBooks(data);
        } catch (err)
    }
}