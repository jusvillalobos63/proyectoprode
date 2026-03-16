const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./prode.db');

db.serialize(() => {
    console.log("🧹 Limpiando la base de datos...");
    
    // Borramos todos los registros
    db.run("DELETE FROM predictions");
    db.run("DELETE FROM matches");
    db.run("DELETE FROM users");
    
    // Reiniciamos los contadores automáticos de ID a cero
    db.run("DELETE FROM sqlite_sequence WHERE name='predictions' OR name='matches' OR name='users'");
    
    console.log("✨ ¡Base de datos reseteada! Quedó 0 km, lista para producción.");
});

setTimeout(() => db.close(), 1000);
