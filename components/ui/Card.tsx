import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Theme';

interface CardProps {
    children?: React.ReactNode;
    style?: ViewStyle;
    variant?: 'elevated' | 'outline' | 'flat' | 'dark'; // Added 'dark'
}

export const Card: React.FC<CardProps> = ({ children, style, variant = 'elevated' }) => {
    return (
        <View style={[styles.card, variantStyles[variant], style]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 24, // More rounded for modern feel
        padding: 20,
        marginBottom: 16,
    },
});

const variantStyles = {
    elevated: {
        backgroundColor: Colors.surface,
        // Soft minimalist shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    flat: {
        backgroundColor: Colors.gray100,
    },
    dark: { // New variant
        backgroundColor: Colors.surfaceDark,
    },
};
