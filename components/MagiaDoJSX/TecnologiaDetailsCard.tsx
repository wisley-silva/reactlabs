import ContadorPersonalizado from "./ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
    tecnologia: any;
}

export default function TecnologiaDetailsCard({ tecnologia }: TecnologiaDetailsCardProps) {

    return (
        <div className="bg-white text-black rounded-xl shadow-lg p-6 m-4">

            <img
                src={`/tecnologias/${tecnologia.image}`}
                alt={tecnologia.title}
                width={120}
                height={120}
            />

            <h1>{tecnologia.title}</h1>

            <p>{tecnologia.description}</p>

            <p>Rating: {tecnologia.rating}/5</p>

            <ContadorPersonalizado title={tecnologia.title} />

        </div>
    );
}