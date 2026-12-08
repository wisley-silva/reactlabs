
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/models/interfaces";

interface ProdutoCardProps {
    produto: Product;
    modo?: 'loja' | 'carrinho';
    onAdicionar?: (produto: Product) => void;
    onRemover?: (id: number) => void;
}

const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

export default function ProdutoCard({
    produto,
    modo = 'loja',
    onAdicionar,
    onRemover
}: ProdutoCardProps) {

    return (
        <article className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">

            <section className="relative h-64 bg-gray-50 flex items-center justify-center p-4 m-4">
                <Image
                    src={`${API_URL}${produto.image}`}
                    alt={produto.title}
                    width={250}
                    height={250}
                    className="object-contain h-full w-full"
                />
            </section>

            <section className="p-5">

                <span className="text-sm text-blue-600 font-medium">
                    {produto.category}
                </span>

                <h2 className="text-lg font-semibold text-gray-800 mt-2 min-h-14">
                    {produto.title}
                </h2>

                <section className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-gray-900">
                        {produto.price} €
                    </span>
                </section>

                {modo === 'loja' ? (
                    <section className="flex flex-col gap-2 mt-4">

                        <Link
                            href={`/produtos/${produto.id}`}
                            className="text-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                        >
                            + info
                        </Link>

                        <button
                            onClick={() => onAdicionar?.(produto)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                        >
                            Adicionar ao carrinho
                        </button>

                    </section>
                ) : (
                    <button
                        onClick={() => onRemover?.(produto.id)}
                        className="w-full mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                        Remover do carrinho
                    </button>
                )}

            </section>

        </article>
    );
}
