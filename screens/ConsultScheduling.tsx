import React from "react";
import { StyleSheet, Text, View, Button, FlatList, TouchableOpacity } from "react-native";
import styles from "../styles";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useState } from "react";
import { ClinicaService } from "../database/ClinicaService";
import { Clinica } from "../model/Clinica";


export default function ConsultScheduling(){
    const navigation = useNavigation();
    const [dados, setDados] = useState({});
    const [carregado, setCarregado] = useState(false);


    useFocusEffect( 
        React.useCallback(() => {
            Load();
        }, [])
    )

    const Load = async () =>{
        try {
            const result = await ClinicaService.findAll();
            setDados(result);
            setCarregado(false);
        } catch{

        }
    }

    const edit = (item: Clinica) => {
        navigation.navigate("SchedulingClient", { clinica: item });
    }

    const exclude = (clinica : Clinica) => {
        const result = ClinicaService.delete(clinica);
        console.log("Resultado exclusão:", result);
        Load();
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}> Consultar Agendamento </Text>
            <FlatList 
                data={dados}
                keyExtractor={item => item.id}
                renderItem={ ({item} : {item:Clinica}) => 
                    <TouchableOpacity
                        style={styles.listItem}
                        onPress={ () => edit(item) }
                        onLongPress={ () => exclude(item) }
                    >
                        <Text style={styles.itemTitle}>Nome: {item.name}</Text>
                        <Text style={styles.itemText}>ID: {item.id}</Text>
                        <Text style={styles.itemText}>Telefone: {item.phone}</Text>
                        <Text style={styles.itemText}>Serviço: {item.service}</Text>
                        <Text style={styles.itemText}>Data do Servico: {item.data_service}</Text>
                    </TouchableOpacity>
                }
                onRefresh={() => Load()}
                refreshing={carregado}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}