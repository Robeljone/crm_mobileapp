// App.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { login } from '../api/auth';
export default function App() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const handleLogin = async () => {
        setLoading(true); // disable button
        setError("");
        try {
            const res = await login(email, password);
            const token = res.data.token;
            // Save token
            await AsyncStorage.setItem("auth_token", token);
            router.replace("/(tabs)")
        } catch (e) {
            setError("Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.innerContainer}>
                <Text style={styles.title}>CRM</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                {error ? <Text style={{ color: "red", marginBottom: 10 }}>{error}</Text> : null}

                <TouchableOpacity
                    style={[styles.button, loading && { opacity: 0.6 }]} // visually show disabled
                    onPress={handleLogin}
                    disabled={loading} // actually disable
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" /> // show spinner while waiting
                    ) : (
                        <Text style={styles.buttonText}>Login</Text>
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp('5%'),
    },
    innerContainer: {
        width: '100%',
        backgroundColor: '#fff',
        padding: wp('8%'),
        borderRadius: wp('2%'),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: wp('8%'),
        fontWeight: 'bold',
        marginBottom: hp('3%'),
        textAlign: 'center',
        color: '#333',
    },
    input: {
        width: '100%',
        height: hp('6%'),
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: wp('1.5%'),
        marginBottom: hp('2%'),
        paddingHorizontal: wp('3%'),
    },
    button: {
        width: '100%',
        height: hp('6%'),
        backgroundColor: '#4e9bde',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: wp('1.5%'),
        marginBottom: hp('2%'),
    },
    buttonText: {
        color: '#fff',
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
    },
    forgotPassword: {
        color: '#4e9bde',
        textAlign: 'center',
        fontSize: wp('4%'),
        marginTop: hp('1%'),
    },
});
