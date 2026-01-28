import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native';
import { Colors, Typography } from '../../constants/Theme';

interface AppButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; // Added 'ghost'
    isLoading?: boolean;
    style?: TextStyle;
    textStyle?: TextStyle;
    icon?: any;
}

export const AppButton: React.FC<AppButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    isLoading = false,
    style,
    textStyle,
    icon
}) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'primary': return Colors.primary; // Black
            case 'secondary': return Colors.surface; // White/Surface
            case 'danger': return Colors.surface; // White with red text (minimalist)
            case 'ghost': return 'transparent';
            default: return Colors.primary;
        }
    };

    const getTextColor = () => {
        switch (variant) {
            case 'secondary': return Colors.text;
            case 'ghost': return Colors.text;
            case 'danger': return '#D32F2F'; // Minimalist red text
            default: return '#FFFFFF'; // White text on Black primary
        }
    };

    const getBorder = () => {
        switch (variant) {
            case 'secondary': return { borderWidth: 1, borderColor: Colors.border };
            default: return {};
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: getBackgroundColor() },
                getBorder(),
                style
            ]}
            onPress={onPress}
            disabled={isLoading}
            activeOpacity={0.8}
        >
            {isLoading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <View style={styles.content}>
                    <Text style={[styles.text, { color: getTextColor() }, textStyle]}>
                        {title}
                    </Text>
                    {icon && <View style={styles.iconContainer}>{icon}</View>}
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16, // Slightly taller
        paddingHorizontal: 24,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        // Minimalist elevation (removed heavy shadow)
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    text: {
        fontFamily: Typography.fontFamily.bold,
        fontSize: Typography.size.md,
        fontWeight: '700',
        letterSpacing: 0.5, // Added tracking
    },
    iconContainer: {
        marginLeft: 8,
    }
});
