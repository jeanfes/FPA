import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import ProductDetailScreen from '@/screens/ProductDetailScreen';
import Button from '@/components/Button';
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

jest.mock('@react-navigation/native', () => {
    const ReactModule = require('react');
    return {
        useFocusEffect: (cb: () => void) => ReactModule.useEffect(() => {
            cb();
        }, [cb]),
    };
});

test('renders detail screen correctly', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductDetailScreen navigation={createMockNavigation() as never} route={{ params: { id: 'uno' } } as never} />
        );
        await flushPromises();
    });
    expect(renderer!.toJSON()).toBeTruthy();
});

test('deletes product from modal', async () => {
    const navigation = createMockNavigation() as never;
    const route = { params: { id: 'uno' } } as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductDetailScreen navigation={navigation} route={route} />
        );
        await flushPromises();
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        buttons[1].props.onPress();
    });

    const modal = renderer!.root.findByType(DeleteModal);
    await ReactTestRenderer.act(async () => {
        await modal.props.onConfirm();
    });

    expect(mockDeleteProduct).toHaveBeenCalled();
});

test('renders error state when load fails', async () => {
    mockGetProductById.mockRejectedValueOnce(new Error('Error al cargar'));
    const navigation = createMockNavigation() as never;
    const route = { params: { id: 'uno' } } as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductDetailScreen navigation={navigation} route={route} />
        );
        await flushPromises();
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
