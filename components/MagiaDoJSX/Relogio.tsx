
"use client";

import { useState, useEffect } from "react";

export default function Relogio() {

    const [hora, setHora] = useState<Date | null>(null);

    useEffect(() => {

        setHora(new Date());

        const intervalo = setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => clearInterval(intervalo);

    }, []);

    return (
        <div>
            <p>
                Hora atual: {hora ? hora.toLocaleTimeString() : "--:--:--"}
            </p>
        </div>
    );
}
