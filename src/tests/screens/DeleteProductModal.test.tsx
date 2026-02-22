import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import DeleteProductModal from '@/screens/DeleteProductModal';
import DeleteModal from '@/components/DeleteModal';
import { flushPromises, createMockNavigation } from '../testHelpers';

const mockGetProductById = jest.fn(async (_id: string) => ({
    id: 'uno',
    name: 'Producto',
    description: 'Descripcion',
    logo: 'logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
}));
const mockDeleteProduct = jest.fn(async (_id: string) => undefined);

jest.mock('@/api/productsApi', () => ({
    getProductById: (id: string) => mockGetProductById(id),
    deleteProduct: (id: string) => mockDeleteProduct(id),
}));

test('renders delete modal screen correctly', async () => {
    const navigation = createMockNavigation() as never;
    const route = { params: { id: 'uno' } } as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <DeleteProductModal navigation={navigation} route={route} />
        );
        await flushPromises();
    });

    expect(renderer!.toJSON()).toBeTruthy();
});

test('renders error state when load fails', async () => {
    mockGetProductById.mockRejectedValueOnce(new Error('Error al cargar'));
    const navigation = createMockNavigation() as never;
    const route = { params: { id: 'uno' } } as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <DeleteProductModal navigation={navigation} route={route} />
        );
        await flushPromises();
    });

    expect(renderer!.toJSON()).toBeTruthy();
});

test('handles delete error gracefully', async () => {
    mockDeleteProduct.mockRejectedValueOnce(new Error('Error al eliminar'));
    const navigation = createMockNavigation() as never;
    const route = { params: { id: 'uno' } } as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <DeleteProductModal navigation={navigation} route={route} />
        );
        await flushPromises();
    });

    const modal = renderer!.root.findByType(DeleteModal);
    await ReactTestRenderer.act(async () => {
        await modal.props.onConfirm();
    });

    expect(mockDeleteProduct).toHaveBeenCalled();
});
