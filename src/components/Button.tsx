import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type ButtonProps = {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
};

function Button({ title, onPress, variant = 'primary' }: ButtonProps): React.JSX.Element {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.base,
                styles[variant] || styles.primary,
                pressed && { opacity: 0.8 }
            ]}
        >
            <Text style={[styles.text, variant === 'danger' && styles.textDanger]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primary: {
        backgroundColor: '#FFDD00',
    },
    secondary: {
        backgroundColor: '#E6E8EF',
    },
    danger: {
        backgroundColor: '#D32F2F',
    },
    text: {
        fontWeight: '600',
        fontSize: 16,
        color: '#0F265C',
    },
    textDanger: {
        color: '#FFFFFF',
    },
});

export default Button;
