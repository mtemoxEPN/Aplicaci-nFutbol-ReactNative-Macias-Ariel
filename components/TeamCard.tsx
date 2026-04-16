// AsyncStorage 1: Añadimos useEffect para que haga algo apenas cargue la pantalla
import React, { useState, useEffect } from "react";
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View, Switch, ToastAndroid } from 'react-native';
// AsyncStorage 2. Importamos la "caja fuerte" (AsyncStorage)
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Team } from '../data/teams';

interface Props {
    // Datos del equipo para renderizar la tarjeta y construir la ruta de detalle
    team: Team;
};

export default function TeamCard({ team }: Props) {

    const router = useRouter();

    // Estados para el equipo favorito y el switch
    const [isFavorite, setIsFavorite] = useState(false);

    // AsyncStorage 3. useEffect: Esto se ejecuta SOLA UNA VEZ cuando la tarjeta aparece en pantalla
    useEffect(() => {
        // Función para ir a buscar el dato guardado
        const loadFavoriteData = async () => {
            try {
                // Buscamos en la memoria usando el ID del equipo (ej. "@favorito_1")
                const savedValue = await AsyncStorage.getItem(`@favorito_${team.id}`);

                // Si encontramos que guardamos un "si", prendemos el Switch
                if (savedValue === 'si') {
                    setIsFavorite(true);
                }
            } catch (error) {
                console.log("Hubo un error al cargar los datos");
            }
        };

        loadFavoriteData(); // Ejecutamos la búsqueda
    }, [team.id]); // El useEffect depende del ID del equipo

    {/* --- COMPONENTE 4 : ToastAndroid --- */ }
    // AsyncStorage 4: Función para manejar el cambio del switch y mostrar un mensaje de selección
    const toggleFavorite = async (value: boolean) => {
        
        // Primero, cambiamos visualmente el Switch
        setIsFavorite(value);

        try {
            if (value === true) {
                // Si lo prendió, mostramos el mensajito (Toast)
                ToastAndroid.show(`¡Guardaste a ${team.name} como favorito!`, ToastAndroid.SHORT);
                // Y guardamos en la "caja fuerte" un "si" para este equipo
                await AsyncStorage.setItem(`@favorito_${team.id}`, 'si');
            } else {
                // Si lo apagó, guardamos un "no" en la "caja fuerte"
                await AsyncStorage.setItem(`@favorito_${team.id}`, 'no');
            }
        } catch (error) {
            console.log("Hubo un error al guardar");
        }
    };

    return (
        <TouchableOpacity
            style={styles.card}
            // Navega a la pantalla de detalle dinámica del equipo seleccionado
            onPress={() => router.push(`/team/${team.id}`)}
        >

            <Image source={team.logo} style={styles.logo} resizeMode='contain' />

            <View style={styles.infoContainer}>
                <Text style={styles.name}>{team.name}</Text>
                <Text style={styles.city}>{team.city}</Text>
                <Text style={styles.titles}>Títulos: {team.titles}</Text>
                <Text style={styles.stadium}>Estadio: {team.stadium}</Text>
            </View>

            {/* --- COMPONENTE 5 : Switch --- */}
            {/* Componente switch */}
            <Switch
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                thumbColor={isFavorite ? "#f5dd4b" : "#f4f3f4"}
                onValueChange={toggleFavorite}
                value={isFavorite}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Diseño horizontal de la tarjeta con espacio entre el logo y el texto
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        margin: 10,
        borderRadius: 8,
        padding: 12,
        elevation: 3,
    },

    // Tamaño del logo y separación respecto al bloque de texto
    logo: {
        width: 60,
        height: 60,
        marginRight: 12,
    },

    infoContainer: {
        flex: 1,
    },

    // Estilo principal del texto para el nombre del equipo
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0e0b0b',
    },

    // Estilo secundario para el texto de la ciudad7ubicacion
    city: {
        fontSize: 14,
        color: '#555',
        marginTop: 4,
    },
    titles: {
        fontSize: 14,
        color: '#555',
        marginTop: 4,
    },
    stadium: {
        fontSize: 14,
        color: '#555',
        marginTop: 4,
    },
});