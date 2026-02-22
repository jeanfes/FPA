import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import AddProductScreen from '@/screens/AddProductScreen';
import InputField from '@/components/InputField';
import DatePickerField from '@/components/DatePickerField';
import Button from '@/components/Button';
import { flushPromises, toDateString, createMockNavigation } from '../testHelpers';

const mockVerifyProductId = jest.fn(async (_id: string) => false);
const mockAddProduct = jest.fn(async (_product: any) => ({
    id: 'uno',
    name: 'Producto',
    description: 'Descripcion larga',
    logo: 'logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
}));

jest.mock('@/api/productsApi', () => ({
    verifyProductId: (id: string) => mockVerifyProductId(id),
    addProduct: (product: any) => mockAddProduct(product),
}));

beforeEach(() => {
    mockVerifyProductId.mockReset();
    mockAddProduct.mockReset();
    mockVerifyProductId.mockResolvedValue(false);
});

test('renders add screen correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <AddProductScreen navigation={createMockNavigation() as never} route={{} as never} />
        );
    });
    expect(renderer!.toJSON()).toBeTruthy();
});

test('submits when form is valid', async () => {
    const navigation = createMockNavigation() as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <AddProductScreen navigation={navigation} route={{} as never} />
        );
    });

    const inputs = renderer!.root.findAllByType(InputField);
    const datePickers = renderer!.root.findAllByType(DatePickerField);

    const releaseDate = new Date();
    releaseDate.setDate(releaseDate.getDate() + 1);
    const revisionDate = new Date(releaseDate);
    revisionDate.setFullYear(revisionDate.getFullYear() + 1);

    await ReactTestRenderer.act(async () => {
        inputs[0].props.onChangeText('uno');
        inputs[1].props.onChangeText('Nombre producto');
        inputs[2].props.onChangeText('Descripcion producto larga');
        inputs[3].props.onChangeText('logo.png');
        datePickers[0].props.onChange(toDateString(releaseDate));
        datePickers[1].props.onChange(toDateString(revisionDate));
        await flushPromises();
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        await buttons[0].props.onPress();
    });
    await flushPromises();

    expect(mockVerifyProductId).toHaveBeenCalled();
    expect(mockAddProduct).toHaveBeenCalled();
});

test('blocks submit when id already exists', async () => {
    mockVerifyProductId.mockResolvedValueOnce(true);
    const navigation = createMockNavigation() as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <AddProductScreen navigation={navigation} route={{} as never} />
        );
    });

    const inputs = renderer!.root.findAllByType(InputField);
    const datePickers = renderer!.root.findAllByType(DatePickerField);

    const releaseDate = new Date();
    releaseDate.setDate(releaseDate.getDate() + 1);
    const revisionDate = new Date(releaseDate);
    revisionDate.setFullYear(revisionDate.getFullYear() + 1);

    await ReactTestRenderer.act(async () => {
        inputs[0].props.onChangeText('uno');
        inputs[1].props.onChangeText('Nombre producto');
        inputs[2].props.onChangeText('Descripcion producto larga');
        inputs[3].props.onChangeText('logo.png');
        datePickers[0].props.onChange(toDateString(releaseDate));
        datePickers[1].props.onChange(toDateString(revisionDate));
        await flushPromises();
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        buttons[0].props.onPress();
        await flushPromises();
    });

    expect(mockAddProduct).not.toHaveBeenCalled();
});

test('blocks submit when form is invalid', async () => {
    const navigation = createMockNavigation() as never;
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
            <AddProductScreen navigation={navigation} route={{} as never} />
        );
    });

    const buttons = renderer!.root.findAllByType(Button);
    await ReactTestRenderer.act(async () => {
        await buttons[0].props.onPress();
    });

    expect(mockVerifyProductId).not.toHaveBeenCalled();
});
