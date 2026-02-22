import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';

type DeleteModalProps = {
    visible: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    productTitle?: string;
};

function DeleteModal({ visible, onConfirm, onCancel, productTitle }: DeleteModalProps): React.JSX.Element {
    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.card}>
                    <View style={styles.content}>
                        <Text style={styles.text}>
                            ¿Estás seguro de eliminar el producto {productTitle}?
                        </Text>
                    </View>
                    <View style={styles.actions}>
                        <Button title="Confirmar" variant="primary" onPress={onConfirm} />
                        <Button title="Cancelar" variant="secondary" onPress={onCancel} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    card: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        padding: 20,
        gap: 20,
    },
    content: {
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        textAlign: 'center',
        color: '#333',
        fontWeight: '500',
    },
    actions: {
        gap: 12,
    },
});

export default DeleteModal;
