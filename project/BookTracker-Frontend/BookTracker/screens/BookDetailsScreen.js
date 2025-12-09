import { useState } from 'react';

export default function BookDetaislScreen({ route, navigation }){
    const { id } = route.params;
    const [book, setBook] = useState(null);

    async function loadBook() {
        
    }
}