import { StyleSheet, Text, View, Button, FlatList, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles";

export default function Services(){
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Serviços Disponiveis</Text>
            <ScrollView 
                contentContainerStyle={styles.servicesList}
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity 
                    style={styles.serviceItem} 
                    onPress={() => Alert.alert("Design Personalizado", "Analisamos cada detalhe da sobrancelha do cliente, trabalhando fio a fio para garantir um resultado super natural e único para o mesmo")}>
                    <View>
                        <Text style={styles.serviceText}>Design Personalizado</Text>
                        <Text style={styles.serviceText}>Valor: R$30</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.serviceItem} 
                    onPress={() => Alert.alert("Design com Henna", "Técnica que combina a remodelação das sobrancelhas (design) com a aplicação de henna, um corante natural, para preencher falhas, alongar os fios e definir o formato de maneira temporária.")}>
                    <View>
                        <Text style={styles.serviceText}>Design com Henna</Text>
                        <Text style={styles.serviceText}>Valor: R$45</Text>
                    </View>
                </TouchableOpacity>
        
                <TouchableOpacity 
                    style={styles.serviceItem} 
                    onPress={() => Alert.alert("Design com Tintura", "É um procedimento estético que combina o alinhamento e a modelagem das sobrancelhas com a aplicação de uma tintura específica para os pelos da região.")}>
                    <View>
                        <Text style={styles.serviceText}>Design com Tintura</Text>
                        <Text style={styles.serviceText}>Valor: R$55</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.serviceItem} 
                    onPress={() => Alert.alert("Brow Lamination", " Técnica de design de sobrancelhas que alinha e modela os pelos para cima, criando um efeito mais cheio, volumoso e com menos falhas.")}>
                    <View>
                        <Text style={styles.serviceText}>Brow Lamination</Text>
                        <Text style={styles.serviceText}>Valor: R$65</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.serviceItem} 
                    onPress={() => Alert.alert("Spa de Sobrancelhas", "Inclui esfoliação, hidratação, design com henna e tintura.")}>
                    <View>
                        <Text style={styles.serviceText}>Spa de Sobrancelhas</Text>
                        <Text style={styles.serviceText}>Valor: R$80</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
}