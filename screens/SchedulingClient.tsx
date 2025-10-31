import { KeyboardAvoidingView, StyleSheet, Text, View, Button, Alert, TouchableOpacity } from "react-native";
import styles from "../styles";
import { useRoute } from "@react-navigation/native";
import { ScrollView, TextInput } from "react-native-gesture-handler";
import { Clinica } from "../model/Clinica";
import { useEffect, useState } from "react";
import { ClinicaService } from "../database/ClinicaService";

export default function SchedulingClient(){

    const [formClinica, setFormClinica] = useState<Partial<Clinica>>({});
    const route = useRoute();

    useEffect(() => {
        if (route.params){
            setFormClinica(route.params.clinica)
        }
    }, [route.params]);

    const save = async() => {
        try {
            if (formClinica.id){
                const updateClinica = new Clinica(formClinica);
                const result = await ClinicaService.update(updateClinica);
                console.log("Resultado update:", result);
                Alert.alert("Sucesso", `Cliente ${result.name} atualizado com sucesso!`);
            } else {
                const newClinica = new Clinica(formClinica);
                const result = await ClinicaService.create(newClinica);
                console.log("Resultado create:", result);
                Alert.alert("Sucesso", `Cliente ${result.name} registrado com sucesso!`);
            }
            reset();
        } catch (error) {
            console.error("Erro ao salvar:", error);
            Alert.alert("Erro", "Ocorreu um erro ao salvar. Verifique se preencheu os campos corretamente.");
        }
    }

    const reset = () => {
        setFormClinica({});
    }

    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <Text style={styles.titulo}> Agendar cliente </Text>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
                
                <Text style={styles.itemText}>Nome do Cliente</Text>
                <TextInput
                    placeholder="Nome"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, name: valor
                    })}
                    value ={formClinica.name}
                />

                <Text style={styles.itemText}>Telefone do cliente</Text>
                <TextInput
                    placeholder="Telefone"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, phone: valor
                    })}
                    value ={formClinica.phone}
                />
                
                <Text style={styles.itemText}>Serviço fornecido</Text>
                <TextInput
                    placeholder="Serviço"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, service: valor
                    })}
                    value ={formClinica.service}
                />

                <Text style={styles.itemText}>Data do serviço</Text>
                <TextInput
                    placeholder="Data"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, data_service: valor
                    })}
                    value ={formClinica.data_service}
                />
                
                <Text style={styles.itemText}>Hora do Serviço</Text>
                <TextInput
                    placeholder="Hora do serviço"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, time_service: valor
                    })}
                    value ={formClinica.time_service}
                />

                <Text style={styles.itemText}>Valor do Serviço</Text>
                <TextInput
                    placeholder="Valor do serviço"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, value_service: valor
                    })}
                    value ={formClinica.value_service}
                />

                <Text style={styles.itemText}>Observações</Text>
                <TextInput
                    placeholder="Observações"
                    style={styles.input}
                    onChangeText={valor => setFormClinica({
                        ...formClinica, observations: valor
                    })}
                    value ={formClinica.observations}
                />

                <TouchableOpacity style={styles.botao} onPress={save}>
                    <Text style={styles.botaoTexto}> Salvar </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botao} onPress={reset}>
                    <Text style={styles.botaoTexto}> Limpar </Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}