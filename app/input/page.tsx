
"use client";

import { useState } from "react";

export default function InputPage() {

    const [texto, setTexto] = useState("");
    const [tecnologia, setTecnologia] = useState("React");

    const [tarefas, setTarefas] = useState<string[]>([]);
    const [novaTarefa, setNovaTarefa] = useState("");

    const [indiceEdicao, setIndiceEdicao] = useState<number | null>(null);

    // Adicionar ou guardar tarefa
    function adicionarTarefa() {

        if (novaTarefa.trim() === "") {
            return;
        }

        if (indiceEdicao !== null) {

            const novasTarefas = [...tarefas];
            novasTarefas[indiceEdicao] = novaTarefa;

            setTarefas(novasTarefas);
            setIndiceEdicao(null);

        } else {

            setTarefas([...tarefas, novaTarefa]);

        }

        setNovaTarefa("");
    }

    // Editar tarefa
    function editarTarefa(index: number) {
        setNovaTarefa(tarefas[index]);
        setIndiceEdicao(index);
    }

    // Apagar tarefa
    function apagarTarefa(index: number) {
        setTarefas(tarefas.filter((_, i) => i !== index));

        if (indiceEdicao === index) {
            setIndiceEdicao(null);
            setNovaTarefa("");
        } else if (indiceEdicao !== null && indiceEdicao > index) {
            setIndiceEdicao(indiceEdicao - 1);
        }
    }

    return (
        <main>

            <h1>Input</h1>

            <h2>Escreve alguma coisa:</h2>

            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escreve aqui..."
            />

            <p>Texto digitado: {texto}</p>


            <h2>Escolhe uma tecnologia:</h2>

            <select
                value={tecnologia}
                onChange={(e) => setTecnologia(e.target.value)}
            >
                <option value="React">React</option>
                <option value="Next.js">Next.js</option>
                <option value="Java">Java</option>
                <option value="Kotlin">Kotlin</option>
                <option value="Python">Python</option>
                <option value="C">C</option>
                <option value="C++">C++</option>
            </select>

            <p>Tecnologia selecionada: {tecnologia}</p>


            <h2>Lista de tarefas</h2>

            <input
                type="text"
                value={novaTarefa}
                onChange={(e) => setNovaTarefa(e.target.value)}
                placeholder="Nova tarefa..."
            />

            <button onClick={adicionarTarefa}>
                {indiceEdicao !== null ? "Guardar" : "Adicionar"}
            </button>

            <ul>
                {tarefas.map((tarefa, index) => (
                    <li key={index}>

                        {tarefa}

                        <button onClick={() => editarTarefa(index)}>
                            Editar
                        </button>

                        <button onClick={() => apagarTarefa(index)}>
                            Apagar
                        </button>

                    </li>
                ))}
            </ul>

        </main>
    );
}
