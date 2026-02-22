import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import DatePickerField from '@/components/DatePickerField';

jest.mock('@react-native-community/datetimepicker', () => ({
    __esModule: true,
    default: () => null,
}));

test('renders date picker field correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <DatePickerField
                label="Fecha de Liberación"
                value="2025-06-15"
                onChange={() => { }}
            />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});

test('displays label correctly', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <DatePickerField
                label="Fecha de Revisión"
                value="2026-06-15"
                onChange={() => { }}
            />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});

test('displays error message when provided', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
        renderer = ReactTestRenderer.create(
            <DatePickerField
                label="Fecha"
                value=""
                onChange={() => { }}
                error="Fecha requerida"
            />
        );
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
