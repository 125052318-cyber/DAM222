import * as SQLite from 'expo-sqlite';

let initPromise = null;

export const initDB = async () => {
    const db = await SQLite.openDatabaseAsync('usuarios.db')

    await db.execAsync(`
        PRAGMA journal_mode = WALL;
        CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        edad INTEGER NOT NULL);
        `);
        return db;
}

export const getDB = async () => {
    if (!initPromise){
        initPromise = initDB().catch((error) =>{
            initPromise = null;
            throw error;
        });
    }
    return await initPromise;
}