import {Stack} from 'expo-router';
import { useEffect } from 'react';
import { getDB } from '../database/database';

export default function RootLayout(){
    useEffect(() => {
        getDB().catch((error) => {
            console.error('Error al inicializar la base de datos SQLite' , error);
        });
    } ,[]);

    return (
         <Stack>
            <Stack.Screen
                name="(Tabs)"
                options={{headerShown:false}}
            />
            <Stack.Screen
                name="detalle" options={{title:"Detalle del Usuario"}}
            />
            <Stack.Screen
                name="actualiza" options={{title:"Actualizar Usuario"}}
            />
        </Stack>
    );
}