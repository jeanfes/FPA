import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import Button from '@/components/Button';

test('renders button correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <Button title="Aceptar" onPress={() => { }} />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
