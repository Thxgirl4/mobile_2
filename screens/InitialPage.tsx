import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Image } from 'react-native';
import styles from '../styles';
import { useNavigation } from '@react-navigation/native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import Home from './Home';

export default function InitialPage() {
    const navigation = useNavigation();

    const goToApp = () => {
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Image 
                    source={require('../assets/RT.png')}
                    style={styles.image}    
                     
                />
                <Text style={styles.title}>Estúdio Thaina Ramires</Text>
                <Text style={styles.subtitle}>Especialista em Sobrancelhas</Text>
                
                <TouchableOpacity 
                    style={styles.enterButton}
                    onPress={goToApp}
                    activeOpacity={0.8}
                >
                    <FontAwesome6 
                        name="calendar-check"
                        size={24} 
                        color="#fff" 
                        style={styles.icon}
                    />
                    <Text style={styles.buttonText}>Gerencie seus clientes</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

