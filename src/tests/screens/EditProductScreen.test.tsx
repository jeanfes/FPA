import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import EditProductScreen from '@/screens/EditProductScreen';
import Button from '@/components/Button';
import { flushPromises, toDateString, createMockNavigation, getRevisionDate } from '../testHelpers';

const releaseDate = new Date();
releaseDate.setDate(releaseDate.getDate() + 1);
const revisionDate = getRevisionDate(releaseDate);
const releaseValue = toDateString(releaseDate);
const revisionValue = toDateString(revisionDate);

const mockGetProductById = jest.fn(async (id: string) => ({
    id: 'uno',
    name: 'Producto',
    description: 'Descripcion',
    logo: 'logo.png',
    date_release: releaseValue,
    date_revision: revisionValue,
}));

const mockEditProduct = jest.fn(async (id: string, product: any) => ({
    id: 'uno',
    name: 'Producto',
    description: 'Descripcion',
    logo: 'logo.png',
    date_release: releaseValue,
    date_revision: revisionValue,
}));

jest.mock('@/api/productsApi', () => ({
    getProductById: (id: string) => mockGetProductById(id),
    editProduct: (id: string, product: any) => mockEditProduct(id, product),
}));

beforeEach(() => {
    mockGetProductById.mockReset();
    mockEditProduct.mockReset();
    mockGetProductById.mockResolvedValue({
        id: 'uno',
        name: 'Producto',
        description: 'Descripcion',
        logo: 'logo.png',
        date_release: releaseValue,
        date_revision: revisionValue,
    });
    mockEditProduct.mockResolvedValue({
        id: 'uno',
        name: 'Producto',
        description: 'Descripcion',
        logo: 'logo.png',
        date_release: releaseValue,
        date_revision: revisionValue,
    });
});

test('renders edit screen correctly', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <EditProductScreen navigation={createMockNavigation() as never} route={{ params: { id: 'uno' } } as never} />
        );
        await flushPromises();
    });
    expect(renderer!.toJSON()).toBeTruthy();
});

test('submits edit successfully', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <EditProductScreen navigation={createMockNavigation() as never} route={{ params: { id: 'uno' } } as never} />
        );
        await flushPromises();
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        await buttons[0].props.onPress();
    });
    await flushPromises();

    expect(mockEditProduct).toHaveBeenCalled();
});

test('handles edit error gracefully', async () => {
    mockEditProduct.mockRejectedValueOnce(new Error('Error al guardar'));
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <EditProductScreen navigation={createMockNavigation() as never} route={{ params: { id: 'uno' } } as never} />
        );
        await flushPromises();
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        await buttons[0].props.onPress();
    });
    await flushPromises();

    expect(mockEditProduct).toHaveBeenCalled();
});

test('handles load error gracefully', async () => {
    mockGetProductById.mockRejectedValueOnce(new Error('Error al cargar'));
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <EditProductScreen navigation={createMockNavigation() as never} route={{ params: { id: 'uno' } } as never} />
        );
        await flushPromises();
    });
    expect(renderer!.toJSON()).toBeTruthy();
});
