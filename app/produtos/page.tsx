
'use client';

import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { Product } from '@/models/interfaces';
import ProdutoCard from '@/components/MagiaDoJSX/ProdutoCard';

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

// Obter produtos da API
const fetcher = async (url: string): Promise<Product[]> => {
    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error('Erro ao obter os produtos da API');
    }

    return resposta.json();
};

export default function ProdutosPage() {

    // ========================================
    // ESTADOS
    // ========================================

    const [ordenacao, setOrdenacao] = useState('nome-asc');
    const [pesquisa, setPesquisa] = useState('');
    const [dadosFiltrados, setDadosFiltrados] = useState<Product[]>([]);

    const [cart, setCart] = useState<Product[]>([]);
    const [cartCarregado, setCartCarregado] = useState(false);

    const [estudante, setEstudante] = useState(false);
    const [cupao, setCupao] = useState('');
    const [respostaCompra, setRespostaCompra] = useState<unknown>(null);
    const [nome, setNome] = useState('');


    // ========================================
    // OBTER PRODUTOS DA API
    // ========================================

    const { data: produtos, error, isLoading } = useSWR<Product[]>(
        `${API_URL}/products`,
        fetcher
    );


    // ========================================
    // FUNÇÕES DO CARRINHO
    // ========================================

    // Adicionar produto ao carrinho
    const adicionarAoCarrinho = (produto: Product) => {
        setCart((carrinhoAtual) => {

            // Evitar produtos repetidos
            if (carrinhoAtual.some((item) => item.id === produto.id)) {
                return carrinhoAtual;
            }

            return [...carrinhoAtual, produto];
        });
    };

    // Remover produto do carrinho
    const removerDoCarrinho = (id: number) => {
        setCart((carrinhoAtual) =>
            carrinhoAtual.filter((produto) => produto.id !== id)
        );
    };

    // Calcular o custo total
    const custoTotal = cart.reduce(
        (total, produto) => total + Number(produto.price),
        0
    );


    // ========================================
    // REALIZAR COMPRA
    // ========================================

    const comprar = async () => {

        if (cart.length === 0) {
            alert('O carrinho está vazio!');
            return;
        }

        if(nome.trim() === ''){
            alert('Introduz o teu nome antes da comprar!');
            return;
        }

        try {
            const resposta = await fetch(`${API_URL}/buy`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    products: cart.map((produto) => produto.id),
                    name: nome,
                    student: estudante,
                    coupon: cupao
                })
            });

            if (!resposta.ok) {
                throw new Error(await resposta.text());
            }

            const dados = await resposta.json();

            setRespostaCompra(dados);
            setCart([]);
            setCupao('');
            setEstudante(false);
            setNome('');

        } catch (erro) {
            console.error('Erro ao comprar:', erro);
            alert('Ocorreu um erro ao realizar a compra.');
        }
    };


    // ========================================
    // EFEITOS
    // ========================================

    // Filtrar e ordenar produtos
    useEffect(() => {
        if (!produtos) return;

        let resultado = produtos.filter((produto) =>
            produto.title.toLowerCase().includes(pesquisa.toLowerCase())
        );

        resultado.sort((a, b) => {

            if (ordenacao === 'nome-asc') {
                return a.title.localeCompare(b.title);
            }

            if (ordenacao === 'nome-desc') {
                return b.title.localeCompare(a.title);
            }

            if (ordenacao === 'preco-asc') {
                return Number(a.price) - Number(b.price);
            }

            if (ordenacao === 'preco-desc') {
                return Number(b.price) - Number(a.price);
            }

            return 0;
        });

        setDadosFiltrados(resultado);

    }, [pesquisa, produtos, ordenacao]);


    // Carregar o carrinho do localStorage
    useEffect(() => {
        const dadosGuardados = localStorage.getItem('cart');

        if (dadosGuardados) {
            try {
                setCart(JSON.parse(dadosGuardados));
            } catch {
                setCart([]);
            }
        }

        setCartCarregado(true);
    }, []);


    // Guardar o carrinho no localStorage
    useEffect(() => {
        if (!cartCarregado) return;

        localStorage.setItem('cart', JSON.stringify(cart));

    }, [cart, cartCarregado]);


    // ========================================
    // ESTADOS DE CARREGAMENTO E ERRO
    // ========================================

    if (isLoading) {
        return <p>A carregar produtos...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }


    // ========================================
    // INTERFACE DA PÁGINA
    // ========================================

    return (
        <main className="min-h-screen p-6">

            <section className="max-w-7xl mx-auto bg-blue-500 rounded-2xl p-6">

                {/* CABEÇALHO */}
                <header className="mb-6">

                    <h1 className="text-3xl font-bold text-white">
                        DEISI Shop - Produtos
                    </h1>

                    {/* Pesquisa */}
                    <input
                        type="text"
                        placeholder="Pesquisar produtos..."
                        value={pesquisa}
                        onChange={(evento) => setPesquisa(evento.target.value)}
                        className="w-full mt-5 p-3 rounded-lg border border-gray-300 bg-white text-gray-800"
                    />

                    {/* Ordenação */}
                    <select
                        value={ordenacao}
                        onChange={(evento) => setOrdenacao(evento.target.value)}
                        className="w-full mt-4 p-3 rounded-lg border border-gray-300 bg-white text-gray-800"
                    >
                        <option value="nome-asc">Nome (A-Z)</option>
                        <option value="nome-desc">Nome (Z-A)</option>
                        <option value="preco-asc">Preço (crescente)</option>
                        <option value="preco-desc">Preço (decrescente)</option>
                    </select>

                </header>


                {/* ========================================
                    PRODUTOS DA LOJA
                ======================================== */}

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {dadosFiltrados.map((produto) => (
                        <ProdutoCard
                            key={produto.id}
                            produto={produto}
                            modo="loja"
                            onAdicionar={adicionarAoCarrinho}
                        />
                    ))}

                </section>


                {/* ========================================
                    CARRINHO DE COMPRAS
                ======================================== */}

                <section className="mt-10 bg-white rounded-xl p-6">

                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        🛒 O meu carrinho ({cart.length})
                    </h2>

                    {/* Produtos selecionados */}
                    {cart.length === 0 ? (

                        <p className="text-gray-600">
                            O carrinho está vazio.
                        </p>

                    ) : (

                        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {cart.map((produto) => (
                                <ProdutoCard
                                    key={produto.id}
                                    produto={produto}
                                    modo="carrinho"
                                    onRemover={removerDoCarrinho}
                                />
                            ))}

                        </section>

                    )}


                    {/* TOTAL */}
                    <section className="border-t mt-6 pt-6 flex justify-between items-center">

                        <h3 className="text-xl font-bold text-gray-900">
                            Total:
                        </h3>

                        <span className="text-2xl font-bold text-green-600">
                            {custoTotal.toFixed(2)} €
                        </span>

                    </section>


                    {/* DADOS DA COMPRA */}
                    <section className="mt-6 border-t pt-6">

                        {/* Nome */}
                            <input
                                type="text"
                                placeholder="Introduz o teu nome"
                                value={nome}
                                onChange={(evento) => setNome(evento.target.value)}
                                className="w-full mb-4 p-3 rounded-lg border border-gray-300 text-gray-800"
                            />

                        {/* Estudante DEISI */}
                        <label className="flex items-center gap-3 text-gray-800">

                            <input
                                type="checkbox"
                                placeholder='O teu nome'
                                checked={estudante}
                                onChange={(evento) => setEstudante(evento.target.checked)}
                                className="w-5 h-5"
                            />

                            Sou estudante DEISI

                        </label>


                        {/* Cupão de desconto */}
                        <input
                            type="text"
                            placeholder="Código do cupão de desconto"
                            value={cupao}
                            onChange={(evento) => setCupao(evento.target.value)}
                            className="w-full mt-4 p-3 rounded-lg border border-gray-300 text-gray-800"
                        />


                        {/* Botão Comprar */}
                        <button
                            onClick={comprar}
                            disabled={cart.length === 0}
                            className="w-full mt-4 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                        >
                            Comprar
                        </button>

                    </section>


                    {/* RESPOSTA DA API */}
                    {respostaCompra !== null && (

                        <section className="mt-6 bg-gray-100 rounded-lg p-4 text-gray-800">

                            <h3 className="text-xl font-bold mb-3">
                                Resultado da compra
                            </h3>

                            <pre className="whitespace-pre-wrap break-words">
                                {JSON.stringify(respostaCompra, null, 2)}
                            </pre>

                        </section>

                    )}

                </section>

            </section>

        </main>
    );
}
