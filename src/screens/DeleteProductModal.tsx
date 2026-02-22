import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import DeleteModal from '@/components/DeleteModal';
import { deleteProduct, getProductById } from '@/api/productsApi';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'DeleteProduct'>;

function DeleteProductModal({ route, navigation }: Props): React.JSX.Element {
    const { id } = route.params;
    const [productTitle, setProductTitle] = useState('');

    useEffect(() => {
        (async () => {
            try {
                const product = await getProductById(id);
                setProductTitle(product.name);
            } catch (err) {
                const message = err instanceof Error ? err.message : 'Error al cargar';
                Alert.alert('Error', message);
            }
        })();
    }, [id]);

    const onConfirm = async (): Promise<void> => {
        try {
            await deleteProduct(id);
            navigation.navigate('ProductsList');
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al eliminar';
            Alert.alert('Error', message);
        }
    };

    return (
        <View style={styles.container}>
            <DeleteModal
                visible
                onCancel={() => navigation.goBack()}
                onConfirm={() => onConfirm()}
                productTitle={productTitle}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default DeleteProductModal;
