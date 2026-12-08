
"use client";

import { useState, useEffect } from "react";

export default function Contador() {

    const [contador, setContador] = useState(0);
    const [historico, setHistorico] = useState<number[]>([]);
    const [carregado, setCarregado] = useState(false);

    // Recuperar dados do localStorage
    useEffect(() => {
        const valorGuardado = localStorage.getItem("contador");
        const historicoGuardado = localStorage.getItem("historico");

        if (valorGuardado !== null) {
            setContador(Number(valorGuardado));
        }

        if (historicoGuardado !== null) {
            setHistorico(JSON.parse(historicoGuardado));
        }

        setCarregado(true);
    }, []);

    // Guardar dados no localStorage
    useEffect(() => {
        if (carregado) {
            localStorage.setItem("contador", contador.toString());
            localStorage.setItem("historico", JSON.stringify(historico));
        }
    }, [contador, historico, carregado]);

    // Incrementar
    function incrementar() {
        if (contador < 10) {
            setContador(contador + 1);
            setHistorico([...historico, contador + 1]);
        }
    }

    // Decrementar
    function decrementar() {
        if (contador > 0) {
            setContador(contador - 1);
            setHistorico([...historico, contador - 1]);
        }
    }

    // Reset
    function reset() {
        setContador(0);
        setHistorico([...historico, 0]);
    }

    // Determinar a cor
    function obterCor() {
        if (contador <= 3) {
            return "red";
        } else if (contador <= 7) {
            return "yellow";
        } else {
            return "green";
        }
    }

    return (
        <div>
            <h1>Contador</h1>

            <h2 style={{ color: obterCor() }}>
                {contador}
            </h2>

            <button onClick={incrementar}>
                Incrementar
            </button>

            <button onClick={decrementar}>
                Decrementar
            </button>

            <button onClick={reset}>
                Reset
            </button>

            <h3>Histórico</h3>

            <ul>
                {historico.map((valor, index) => (
                    <li key={index}>{valor}</li>
                ))}
            </ul>
        </div>
    );
}
