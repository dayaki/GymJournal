import React, { useRef } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Colors, Typography } from '../../constants/Theme';

interface AppInputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const AppInput: React.FC<AppInputProps> = ({
    label,
    error,
    style,
    ...props
}) => {
    const inputRef = useRef<TextInput>(null);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                ref={inputRef}
                style={[styles.input, style]}
                placeholderTextColor={Colors.textLight}
                selectionColor={Colors.primary}
                {...props}
            />
            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontFamily: Typography.fontFamily.medium,
        fontSize: Typography.size.sm,
        color: Colors.text,
        marginBottom: 6,
    },
    input: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: Typography.size.md,
        fontFamily: Typography.fontFamily.regular,
        color: Colors.text,
    },
    error: {
        color: Colors.danger,
        fontSize: Typography.size.xs,
        fontFamily: Typography.fontFamily.medium,
        marginTop: 4,
    }
});
