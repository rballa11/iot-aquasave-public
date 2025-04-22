//press button
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

const Butt = () => {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sprinklerify</Text>
            <Text style={styles.label}>Welcome to Sprinklerify!</Text>
            <Text style={styles.label}>Please select an option:</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.replace('/(auth)/login')}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.replace('/(auth)/login')}>
                <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
        </View>
    );
}
export default Butt;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    label: {
        fontSize: 18,
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#d3d3d3',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
        marginVertical: 8,
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 18,
        color: '#000',
        fontWeight: 'bold',
    },
});