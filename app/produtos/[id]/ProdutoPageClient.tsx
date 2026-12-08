
'use client';

import { useParams } from 'next/navigation';
import useSWR from 'swr';
import Link from 'next/link';
import { Product } from '@/models/interfaces';
import ProdutoDetalhe from '@/components/MagiaDoJSX/ProdutoDetalhe';

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

const fetcher = async (url: string): Promise<Product> => {
    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error('Erro ao obter os detalhes do produto');
    }

    return resposta.json();
};

export default function ProdutoPageClient() {

    const parametros = useParams();
    const id = parametros.id as string;

    const { data: produto, error, isLoading } = useSWR<Product>(
        `${API_URL}/products/${id}`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar produto...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    if (!produto) {
        return <p>Produto não encontrado.</p>;
    }

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            <section className="max-w-3xl mx-auto">

                <header className="mb-6">
                    <Link
                        href="/produtos"
                        className="text-blue-600 hover:underline"
                    >
                        ← Voltar aos produtos
                    </Link>
                </header>

                <ProdutoDetalhe produto={produto} />

            </section>
        </main>
    );
}
