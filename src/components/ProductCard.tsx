import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ProductInterface } from '@/models/ProductInterface';

type ProductCardProps = {
    product: ProductInterface;
    onPress: () => void;
    isFirst?: boolean;
    isLast?: boolean;
};

function ProductCard({ product, onPress, isFirst, isLast }: ProductCardProps): React.JSX.Element {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.card,
                isFirst && styles.cardFirst,
                isLast && styles.cardLast,
                pressed && styles.cardPressed
            ]}
        >
            <View style={styles.content}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.id}>ID: {product.id}</Text>
            </View>
            <Text style={styles.chevron}>{'>'}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: '#e0e0e0',
    },
    cardFirst: {
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        borderTopWidth: 1,
    },
    cardLast: {
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5,
        borderBottomWidth: 1,
    },
    cardPressed: {
        backgroundColor: '#f9f9f9',
    },
    content: {
        gap: 4,
    },
    name: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    id: {
        fontSize: 14,
        color: '#888',
    },
    chevron: {
        fontSize: 18,
        color: '#ccc',
        fontWeight: 'bold',
    },
});

export default ProductCard;
