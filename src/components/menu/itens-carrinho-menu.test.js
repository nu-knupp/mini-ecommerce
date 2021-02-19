import React from 'react';
import { render } from '@testing-library/react';
import ItensCarrinhoMenu from './itens-carrinho-menu';

describe('Teste do componente de itens do carrinho do menu', () => {

    it('deve renderizar o carrinho vazio', () => {
        const { getByTestId } = render(
            <ItensCarrinhoMenu produtos={[]} />
        );
        expect(getByTestId('itens')).toHaveTextContent('Carrinho vazio...');
    });

    it('deve renderizar o carrinho com um produto', () => {
        const produtos = [{ nome: 'Aprenda React', preco: 'R$ 59,99', quantidade: 1 }];
        const { getByTestId } = render(<ItensCarrinhoMenu produtos={produtos} />);
        expect(getByTestId(produtos[0].nome)).toHaveTextContent('Aprenda React - 1 x R$ 59,99');
    });
})