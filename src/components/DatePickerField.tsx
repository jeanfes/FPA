import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

type DatePickerFieldProps = {
    label: string;
    value: string;
    onChange: (date: string) => void;
    error?: string;
    editable?: boolean;
    minimumDate?: Date;
};

function DatePickerField({
    label,
    value,
    onChange,
    error,
    editable = true,
    minimumDate,
}: DatePickerFieldProps): React.JSX.Element {
    const [showPicker, setShowPicker] = useState(false);

    const parseDate = (dateString: string): Date => {
        if (!dateString) {
            return new Date();
        }
        const parts = dateString.split('-');
        if (parts.length === 3) {
            const year = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const day = parseInt(parts[2], 10);
            return new Date(year, month, day);
        }
        return new Date();
    };

    const formatDate = (date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const currentDate = parseDate(value);

    const handleDateChange = (_event: any, selectedDate?: Date) => {
        if (Platform.OS === 'android') {
            setShowPicker(false);
        }
        if (selectedDate) {
            onChange(formatDate(selectedDate));
        }
    };

    const handlePress = () => {
        if (editable) {
            setShowPicker(true);
        }
    };

    const handleCancel = () => {
        setShowPicker(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <Pressable
                onPress={handlePress}
                style={[
                    styles.input,
                    !editable && styles.disabled,
                    !!error && styles.inputError,
                ]}
            >
                <Text style={[styles.inputText, !value && styles.placeholder]}>
                    {value || 'Seleccionar fecha'}
                </Text>
            </Pressable>
            {!!error && <Text style={styles.errorText}>{error}</Text>}
            {showPicker && (
                <>
                    {Platform.OS === 'ios' && (
                        <View style={styles.iosPickerContainer}>
                            <View style={styles.iosPickerHeader}>
                                <Pressable onPress={handleCancel}>
                                    <Text style={styles.iosPickerButton}>Cancelar</Text>
                                </Pressable>
                                <Pressable onPress={() => setShowPicker(false)}>
                                    <Text style={styles.iosPickerButton}>Listo</Text>
                                </Pressable>
                            </View>
                            <DateTimePicker
                                value={currentDate}
                                mode="date"
                                display="spinner"
                                onChange={handleDateChange}
                                minimumDate={minimumDate}
                            />
                        </View>
                    )}
                    {Platform.OS === 'android' && (
                        <DateTimePicker
                            value={currentDate}
                            mode="date"
                            display="default"
                            onChange={handleDateChange}
                            minimumDate={minimumDate}
                        />
                    )}
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 8,
    },
    label: {
        fontWeight: '500',
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderColor: '#ccc',
        backgroundColor: '#fff',
    },
    inputError: {
        borderColor: '#D32F2F',
    },
    disabled: {
        backgroundColor: '#f0f0f0',
    },
    inputText: {
        fontSize: 16,
        color: '#000',
    },
    placeholder: {
        color: '#999',
    },
    errorText: {
        color: '#D32F2F',
        fontSize: 12,
    },
    iosPickerContainer: {
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
    iosPickerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    iosPickerButton: {
        color: '#007AFF',
        fontSize: 16,
    },
});

export default DatePickerField;
