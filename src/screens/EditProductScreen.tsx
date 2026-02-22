import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Button from '@/components/Button';
import InputField from '@/components/InputField';
import DatePickerField from '@/components/DatePickerField';
import { editProduct, getProductById } from '@/api/productsApi';
import type { RootStackParamList } from '@/navigation/types';
import { validateProductForm } from '@/utils/validations';
import type { ProductFormErrors } from '@/utils/validations';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProduct'>;

function EditProductScreen({ route, navigation }: Props): React.JSX.Element {
    const { id } = route.params;
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [logo, setLogo] = useState('');
    const [dateRelease, setDateRelease] = useState('');
    const [dateRevision, setDateRevision] = useState('');
    const [errors, setErrors] = useState<ProductFormErrors>({});
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const product = await getProductById(id);
                setName(product.name);
                setDescription(product.description);
                setLogo(product.logo);
                setDateRelease(product.date_release);
                setDateRevision(product.date_revision);
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Error al cargar';
                Alert.alert('Error', message);
                navigation.goBack();
            }
        })();
    }, [id, navigation]);

    const computeRevision = (value: string): string => {
        const parts = value.split('-').map(part => Number(part));
        if (parts.length !== 3) {
            return '';
        }
        const [year, month, day] = parts;
        if (!year || !month || !day) {
            return '';
        }
        const date = new Date(year, month - 1, day);
        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return '';
        }
        date.setFullYear(date.getFullYear() + 1);
        const nextYear = date.getFullYear();
        const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
        const nextDay = String(date.getDate()).padStart(2, '0');
        return `${nextYear}-${nextMonth}-${nextDay}`;
    };

    const handleReleaseDateChange = (date: string) => {
        setDateRelease(date);
        setDateRevision(computeRevision(date));
    };

    const submit = async (): Promise<void> => {
        const validation = validateProductForm({
            id,
            name,
            description,
            logo,
            date_release: dateRelease,
            date_revision: dateRevision,
        });

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        setErrors({});

        setSubmitting(true);
        try {
            await editProduct(id, {
                id,
                name,
                description,
                logo,
                date_release: new Date(dateRelease),
                date_revision: new Date(dateRevision),
            });
            navigation.goBack();
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al guardar';
            Alert.alert('Error', message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.form}>
                <InputField label="ID" value={id} onChangeText={() => { }} editable={false} error={errors.id} />
                <InputField label="Nombre" value={name} onChangeText={setName} error={errors.name} />
                <InputField
                    label="Descripción"
                    value={description}
                    onChangeText={setDescription}
                    error={errors.description}
                />
                <InputField
                    label="Logo"
                    value={logo}
                    onChangeText={setLogo}
                    error={errors.logo}
                />
                <DatePickerField
                    label="Fecha Liberación"
                    value={dateRelease}
                    onChange={handleReleaseDateChange}
                    error={errors.date_release}
                />
                <DatePickerField
                    label="Fecha Revisión"
                    value={dateRevision}
                    onChange={setDateRevision}
                    editable={false}
                    error={errors.date_revision}
                />
            </View>
            <View style={styles.actions}>
                <Button title={submitting ? 'Guardando...' : 'Guardar'} onPress={() => submit()} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 30,
    },
    form: {
        gap: 12,
        marginBottom: 20,
    },
    actions: {
        gap: 10,
    },
});

export default EditProductScreen;
