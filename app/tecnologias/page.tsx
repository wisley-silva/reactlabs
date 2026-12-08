import tecnologias from '@/app/data/tecnologias.json';
import TecnologiaCard from "../../components/MagiaDoJSX/TecnologiaCard";
import TecnologiaDetailsCard from "../../components/MagiaDoJSX/TecnologiaDetailsCard";

export default function Page() {

    const listaTecnologias = JSON.parse(JSON.stringify(tecnologias));

    return (
        <div>
            <h2>Tecnologias Exploradas</h2>

            <div>
                {listaTecnologias.map((tecnologia: any, i: number) => {
                    return (
                        <TecnologiaCard
                            key={i}
                            tecnologia={tecnologia}
                        />
                    );
                })}
            </div>

            <h2>Detalhes da Tecnologia</h2>

            <TecnologiaDetailsCard
                tecnologia={listaTecnologias[0]}
            />

        </div>
    );
}