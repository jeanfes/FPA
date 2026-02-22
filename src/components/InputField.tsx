import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

type InputFieldProps = {
    label: string;
    value: string;
    onChangeText: (value: string) => void;
    keyboardType?: 'default' | 'numeric';
    editable?: boolean;
    placeholder?: string;
    error?: string;
};

function InputField({
    label,
    value,
    onChangeText,
    keyboardType = 'default',
    editable = true,
    placeholder,
    error,
}: InputFieldProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                style={[
                    styles.input,
                    !editable && styles.disabled,
                    !!error && styles.inputError,
                ]}
                editable={editable}
                placeholder={placeholder}
            />
            {!!error && <Text style={styles.errorText}>{error}</Text>}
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
    },
    inputError: {
        borderColor: '#D32F2F',
    },
    disabled: {
        backgroundColor: '#f0f0f0',
        color: '#888',
    },
    errorText: {
        color: '#D32F2F',
        fontSize: 12,
    },
});

export default InputField;
