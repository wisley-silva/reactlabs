
import Image from "next/image";
import { Product } from "@/models/interfaces";

interface ProdutoDetalheProps {
    produto: Product;
}

const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
    return (
        <article className="bg-white rounded-xl shadow-lg p-6">

            <section className="flex justify-center bg-gray-50 rounded-lg p-4">
                <Image
                    src={`${API_URL}${produto.image}`}
                    alt={produto.title}
                    width={350}
                    height={350}
                    className="object-contain"
                />
            </section>

            <section className="mt-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    {produto.title}
                </h1>

                <p className="text-blue-600 mt-2">
                    {produto.category}
                </p>

                <p className="text-2xl font-bold mt-4 text-gray-900">
                    {produto.price} €
                </p>

                <p className="text-gray-700 mt-6">
                    {produto.description}
                </p>

                <section className="mt-6 border-t pt-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Avaliação
                    </h2>

                    <p className="text-gray-700 mt-2">
                        Classificação: {produto.rating.rate} / 5
                    </p>

                    <p className="text-gray-700">
                        Número de avaliações: {produto.rating.count}
                    </p>
                </section>
            </section>

        </article>
    );
}
