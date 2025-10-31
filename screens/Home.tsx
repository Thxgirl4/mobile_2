import { StyleSheet, Text, View, Button, FlatList, Image, ImageBackground } from "react-native";
import styles from "../styles";
import { useNavigation } from "@react-navigation/native";

export default function Home(){
    const navigation = useNavigation();

    return (
        <ImageBackground source={require('../assets/background.jpg')} style={{flex: 1, resizeMode: 'cover', justifyContent: 'center'}}>
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: -300}}>
                <Text style={styles.title}> Especialista em Design de Sobrancelhas </Text>
            </View>
        </ImageBackground>
    )
}