
"use client";

import { useState, useEffect } from "react";

export default function ContadorPersonalizado({ title }: { title: string }) {

    const [likes, setLikes] = useState(0);

    useEffect(() => {
        const valorGuardado = localStorage.getItem("likes-" + title);

        if (valorGuardado !== null) {
            setLikes(Number(valorGuardado));
        }
    }, [title]);

    function adicionarLike() {
        const novoValor = likes + 1;

        setLikes(novoValor);

        localStorage.setItem("likes-" + title, novoValor.toString());
    }

    return (
        <button onClick={adicionarLike}>
            ❤️ {likes}
        </button>
    );
}
