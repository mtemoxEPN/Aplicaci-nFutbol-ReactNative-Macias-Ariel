import { Stack, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { teams } from "../../data/teams";

export default function TeamDetailScreen() {
    // Lee el id desde la ruta dinamica /team/[id] 
    const { id } = useLocalSearchParams<{ id: string }>();
    // Busca el equipo correspondiente al id en el arreglo de equipos
    const team = teams.find((t) => t.id === id);

    // Muestra un estado vacio si el id no existe en los datos
    if (!team) {
        return (
            <View style={styles.container}>
                <Text>Equipo no encontrado</Text>
            </View>
        );
    };

    return (
        
        <View style={styles.container}>

            {/* Actualiza el titulo del header con el nombre del equipo */}

            <Stack.Screen options={{ title: team.name }}/>
            <Image source={team.logo} style={styles.logo} resizeMode="contain"/>
            <Text style={styles.name}>{team.name}</Text>
            <Text style={styles.city}>{team.city}</Text>

        </View>
    );
};

const styles = StyleSheet.create({
    // Contenedor principal centrado para la pantalla de detalle
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f4f8',
    },
    // Variante centrada isada en el estado de equipo no encontrado
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    // Tamaño del escudo/logo en la voista de detalle
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1a1a2e',
        marginBottom: 10,
    },
    city: {
        fontSize: 20,
        color: '#1a1a2e',
    },
});