
import { Suspense } from 'react';
import ProdutoPageClient from './ProdutoPageClient';

export default function PaginaProduto() {
    return (
        <Suspense fallback={<p>A carregar produto...</p>}>
            <ProdutoPageClient />
        </Suspense>
    );
}
