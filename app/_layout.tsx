import { Stack } from "expo-router";

// Layout raiz: aplica configuracion global de navegación
// las pantallas del stack
export default function RootLayout() {
  return (
    <Stack
        screenOptions={{
          // Estilo del encabezado de toda la aplicacion
          headerStyle: { backgroundColor: '#1a1a2e' },
          // Color de los botones e iconos del header 
          headerTintColor: '#FFD700',
          // Estilo del texto del título del header
          headerTitleStyle: { fontWeight: 'bold' },
        }}
    />
  );
};