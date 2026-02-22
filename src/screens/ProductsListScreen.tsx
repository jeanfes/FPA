import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/api/productsApi';
import type { ProductInterface } from '@/models/ProductInterface';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductsList'>;

function ProductsListScreen({ navigation }: Props): React.JSX.Element {
    const [products, setProducts] = useState<ProductInterface[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<ProductInterface[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getProducts();
            setProducts(data);
            setFilteredProducts(data);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al cargar';
            setError(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadProducts();
        }, [loadProducts]),
    );

    useEffect(() => {
        if (!search) {
            setFilteredProducts(products);
        } else {
            const lowerSearch = search.toLowerCase();
            const filtered = products.filter(
                p =>
                    p.name.toLowerCase().includes(lowerSearch) ||
                    p.id.toLowerCase().includes(lowerSearch)
            );
            setFilteredProducts(filtered);
        }
    }, [search, products]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search..."
                    placeholderTextColor="#999"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <View style={styles.listContainer}>
                <Text style={styles.countText}>Registros: {filteredProducts.length}</Text>
                {loading && (
                    <View style={styles.loadingBox}>
                        <ActivityIndicator size="small" />
                    </View>
                )}
                {!!error && <Text style={styles.errorText}>{error}</Text>}
                <FlatList
                    data={filteredProducts}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.emptyText}>No hay productos</Text>}
                    renderItem={({ item, index }) => (
                        <ProductCard
                            product={item}
                            onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
                            isFirst={index === 0}
                            isLast={index === filteredProducts.length - 1}
                        />
                    )}
                />
            </View>

            <View style={styles.footer}>
                <Button title="Agregar" onPress={() => navigation.navigate('AddProduct')} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    searchContainer: {
        padding: 16,
        marginBottom: 20,
    },
    searchInput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        padding: 10,
        fontSize: 14,
        color: '#000',
    },
    listContainer: {
        flex: 1,
        paddingHorizontal: 16,
    },
    countText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    loadingBox: {
        paddingVertical: 8,
    },
    errorText: {
        color: '#D32F2F',
        marginBottom: 8,
    },
    list: {
        paddingBottom: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#666',
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
});

export default ProductsListScreen;
