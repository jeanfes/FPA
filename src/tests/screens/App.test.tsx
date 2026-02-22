import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '@/App';

test('renders app correctly', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(<App />);
    });

    expect(renderer!.toJSON()).toBeTruthy();
});
