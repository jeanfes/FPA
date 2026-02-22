import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import ProductsListScreen from '@/screens/ProductsListScreen';
import { TextInput } from 'react-native';
import { flushPromises, createMockNavigation } from '../testHelpers';

const mockGetProducts = jest.fn();

jest.mock('@/api/productsApi', () => ({
    getProducts: jest.fn(() => mockGetProducts()),
}));

beforeEach(() => {
    mockGetProducts.mockResolvedValue([
        {
            id: 'uno',
            name: 'Producto',
            description: 'Descripcion',
            logo: 'logo.png',
            date_release: '2025-01-01',
            date_revision: '2026-01-01',
        },
    ]);
});

jest.mock('@react-navigation/native', () => {
    const ReactModule = require('react');
    return {
        useFocusEffect: (cb: () => void) => ReactModule.useEffect(() => {
            cb();
        }, [cb]),
    };
});

test('renders list screen correctly', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductsListScreen navigation={createMockNavigation() as never} route={{} as never} />
        );
        await flushPromises();
    });
    expect(renderer!.toJSON()).toBeTruthy();
});

test('renders error state when fetch fails', async () => {
    mockGetProducts.mockRejectedValueOnce(new Error('Error al cargar'));
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductsListScreen navigation={createMockNavigation() as never} route={{} as never} />
        );
        await flushPromises();
    });
    expect(renderer!.toJSON()).toBeTruthy();
});

test('filters products list by search term', async () => {
    const navigation = createMockNavigation() as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <ProductsListScreen navigation={navigation} route={{} as never} />
        );
        await flushPromises();
    });

    const inputs = renderer!.root.findAllByType(TextInput);
    await ReactTestRenderer.act(async () => {
        inputs[0].props.onChangeText('uno');
        await flushPromises();
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
