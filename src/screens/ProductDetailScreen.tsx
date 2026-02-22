import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import DeleteModal from '@/components/DeleteModal';
import { deleteProduct, getProductById } from '@/api/productsApi';
import type { ProductInterface } from '@/models/ProductInterface';
import type { RootStackParamList } from '@/navigation/types';
import { formatDate } from '@/utils/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

function ProductDetailScreen({ route, navigation }: Props): React.JSX.Element {
    const { id } = route.params;
    const [product, setProduct] = useState<ProductInterface | undefined>();
    const [modalVisible, setModalVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadProduct = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const result = await getProductById(id);
            setProduct(result);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al cargar';
            setError(message);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useFocusEffect(
        useCallback(() => {
            loadProduct();
        }, [loadProduct])
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error || !product) {
        return (
            <View style={styles.container}>
                <Text>{error || 'Producto no encontrado'}</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.titleContainer}>
                <Text style={styles.idTitle}>ID: {product.id}</Text>
                <Text style={styles.subtitle}>Información extra</Text>
            </View>

            <View style={styles.detailsContainer}>
                <View style={styles.row}>
                    <Text style={styles.label}>Nombre</Text>
                    <Text style={styles.value}>{product.name}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Descripción</Text>
                    <Text style={styles.value}>{product.description}</Text>
                </View>
                <View style={styles.logoRow}>
                    <Text style={styles.label}>Logo</Text>
                    <Image
                        source={{ uri: product.logo }}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Fecha liberación</Text>
                    <Text style={styles.value}>{formatDate(product.date_release)}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.label}>Fecha revisión</Text>
                    <Text style={styles.value}>{formatDate(product.date_revision)}</Text>
                </View>
            </View>

            <View style={styles.actions}>
                <Button
                    title="Editar"
                    variant="secondary"
                    onPress={() => navigation.navigate('EditProduct', { id: product.id })}
                />
                <Button
                    title="Eliminar"
                    variant="danger"
                    onPress={() => setModalVisible(true)}
                />
            </View>

            <DeleteModal
                visible={modalVisible}
                onCancel={() => setModalVisible(false)}
                onConfirm={async () => {
                    try {
                        await deleteProduct(product.id);
                        setModalVisible(false);
                        navigation.goBack();
                    } catch (err) {
                        const message = err instanceof Error ? err.message : 'Error al eliminar';
                        Alert.alert('Error', message);
                    }
                }}
                productTitle={product.name}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        paddingBottom: 30,
    },
    header: {
        padding: 16,
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0F265C',
    },
    titleContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    idTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0F265C',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
    },
    detailsContainer: {
        paddingHorizontal: 20,
        gap: 20,
        marginBottom: 40,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logoRow: {
        gap: 10,
    },
    label: {
        fontSize: 14,
        color: '#666',
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F265C',
        maxWidth: '60%',
        textAlign: 'right',
    },
    logo: {
        width: '100%',
        height: 100,
        backgroundColor: '#f9f9f9',
        borderRadius: 5,
    },
    actions: {
        paddingHorizontal: 20,
        gap: 10,
    },
});

export default ProductDetailScreen;
