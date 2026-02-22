import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import ProductCard from '@/components/ProductCard';
import type { ProductInterface } from '@/models/ProductInterface';

const mockProduct: ProductInterface = {
    id: 'test-id',
    name: 'Tarjeta de Crédito',
    description: 'Descripción del producto',
    logo: 'logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
};

test('renders product card correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <ProductCard product={mockProduct} onPress={() => { }} isFirst isLast />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
