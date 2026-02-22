import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import DeleteModal from '@/components/DeleteModal';

test('renders delete modal correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <DeleteModal
                visible
                onConfirm={() => { }}
                onCancel={() => { }}
                productTitle="Producto de prueba"
            />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
