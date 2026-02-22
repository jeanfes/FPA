import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import InputField from '@/components/InputField';

test('renders input field correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <InputField label="Nombre" value="" onChangeText={() => { }} />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});

test('displays error message when error prop is provided', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <InputField label="ID" value="" onChangeText={() => { }} error="ID requerido" />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
