import { Stack } from 'expo-router';
import React, { useState } from "react";
import { SectionList, StyleSheet, View, TextInput, ActivityIndicator, Text } from 'react-native';
import TeamCard from '../components/TeamCard';
import { teams } from '../data/teams';

const groupedTeams = [
    {
        title: 'Equipos de la Costa',
        data: teams.filter(t => t.city === 'Guayaquil'),
    },
    {
        title: 'Equipos de la Sierra',
        data: teams.filter(t => t.city === 'Quito'),
    }
];

// Pantalla principal: muestra el listado de equipos del fútbol ecuatoriano 
export default function Home() {

    // Estado para guardar lo que se escriba en el TextInput
    const [clientName, setClientName] = useState('');

    return(

        <View style={styles.container}>

            {/* Condigura el título de la pnatalla en el header */}
            <Stack.Screen options={{ title: "Equipos del Ecuador" }}/>
            {/* --- COMPONENTE 1: TextInput --- */}
            <TextInput
                style={styles.input}
                onChangeText={setClientName}
                value={clientName}
                placeholder="Ingresa el nombre del equipo..."
            />

            {/* --- COMPONENTE 2: ActivityIndicator --- */}
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Cargando datos en vivo...</Text>
                <ActivityIndicator size="small" color="#0000ff" />
            </View>

            {/* --- COMPONENTE 3: SectionList (Reemplaza al FlatList) --- */}
            <SectionList
                sections={groupedTeams}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <TeamCard team={item} />}
                // Esto dibuja el título de cada sección (Costa o Sierra)
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={styles.headerTitle}>{title}</Text>
                )}
                contentContainerStyle={styles.list}    
            />

        </View>

    );

};

const styles = StyleSheet.create({
    // Contenedor base de la pantalla
    container: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },

    // Espaciado vertical de la lista
    list: {
        paddingVertical: 10,
    },

    // --- ESTILOS NUEVOS PARA LOS COMPONENTES ---
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 5,
    },
    loadingText: {
        marginRight: 10,
        color: '#666',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        backgroundColor: '#e0e7ff',
        padding: 8,
        marginHorizontal: 10,
        borderRadius: 5,
        marginTop: 10,
    }
});