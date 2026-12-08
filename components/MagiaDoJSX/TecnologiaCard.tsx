import ContadorPersonalizado from "./ContadorPersonalizado";

interface TecnologiaCardProps {
    tecnologia: any;
}

export default function TecnologiaCard({ tecnologia }: TecnologiaCardProps) {

    return (
        <div className="bg-white text-black rounded-xl shadow-lg p-6 m-4">

            <img
                src={`/tecnologias/${tecnologia.image}`}
                alt={tecnologia.title}
                width={80}
                height={80}
            />

            <h3>{tecnologia.title}</h3>
            <p>{tecnologia.description}</p>
            <p>Rating: {tecnologia.rating}/5</p>

            <ContadorPersonalizado title={tecnologia.title} />

        </div>
    );
}