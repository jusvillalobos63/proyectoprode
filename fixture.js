const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./prode.db');

// Los 72 partidos de la Fase de Grupos formateados
const partidosFaseGrupos = [
    // 11 de junio
    { stage: 'Grupos', team1: 'México', team2: 'Sudáfrica' },
    { stage: 'Grupos', team1: 'Corea del Sur', team2: 'Dinamarca/Macedonia/Rep. Checa/Irlanda' },
    // 12 de junio
    { stage: 'Grupos', team1: 'Canadá', team2: 'Italia/Nigeria/Gales/Bosnia' },
    { stage: 'Grupos', team1: 'Estados Unidos', team2: 'Paraguay' },
    // 13 de junio
    { stage: 'Grupos', team1: 'Qatar', team2: 'Suiza' },
    { stage: 'Grupos', team1: 'Brasil', team2: 'Marruecos' },
    { stage: 'Grupos', team1: 'Haití', team2: 'Escocia' },
    { stage: 'Grupos', team1: 'Australia', team2: 'Turquía/Rumania/Eslovaquia/Kosovo' },
    // 14 de junio
    { stage: 'Grupos', team1: 'Alemania', team2: 'Curazao' },
    { stage: 'Grupos', team1: 'Países Bajos', team2: 'Japón' },
    { stage: 'Grupos', team1: 'Costa de Marfil', team2: 'Ecuador' },
    { stage: 'Grupos', team1: 'Ucrania/Suecia/Polonia/Albania', team2: 'Túnez' },
    // 15 de junio
    { stage: 'Grupos', team1: 'España', team2: 'Cabo Verde' },
    { stage: 'Grupos', team1: 'Bélgica', team2: 'Egipto' },
    { stage: 'Grupos', team1: 'Arabia Saudita', team2: 'Uruguay' },
    { stage: 'Grupos', team1: 'Irán', team2: 'Nueva Zelanda' },
    // 16 de junio
    { stage: 'Grupos', team1: 'Francia', team2: 'Senegal' },
    { stage: 'Grupos', team1: 'Irak/Bolivia/Surinam', team2: 'Noruega' },
    { stage: 'Grupos', team1: 'Argentina', team2: 'Argelia' },
    { stage: 'Grupos', team1: 'Austria', team2: 'Jordania' },
    // 17 de junio
    { stage: 'Grupos', team1: 'Portugal', team2: 'Jamaica/RD Congo/N. Caledonia' },
    { stage: 'Grupos', team1: 'Inglaterra', team2: 'Croacia' },
    { stage: 'Grupos', team1: 'Ghana', team2: 'Panamá' },
    { stage: 'Grupos', team1: 'Uzbekistán', team2: 'Colombia' },
    // 18 de junio
    { stage: 'Grupos', team1: 'Dinamarca/Macedonia/Rep. Checa/Irlanda', team2: 'Sudáfrica' },
    { stage: 'Grupos', team1: 'Suiza', team2: 'Italia/Irlanda/Gales/Bosnia' },
    { stage: 'Grupos', team1: 'Canadá', team2: 'Qatar' },
    { stage: 'Grupos', team1: 'México', team2: 'Corea del Sur' },
    // 19 de junio
    { stage: 'Grupos', team1: 'Estados Unidos', team2: 'Australia' },
    { stage: 'Grupos', team1: 'Escocia', team2: 'Marruecos' },
    { stage: 'Grupos', team1: 'Brasil', team2: 'Haití' },
    { stage: 'Grupos', team1: 'Turquía/Rumania/Eslovaquia/Kosovo', team2: 'Paraguay' },
    // 20 de junio
    { stage: 'Grupos', team1: 'Países Bajos', team2: 'Ucrania/Suecia/Polonia/Albania' },
    { stage: 'Grupos', team1: 'Alemania', team2: 'Costa de Marfil' },
    { stage: 'Grupos', team1: 'Ecuador', team2: 'Curazao' },
    { stage: 'Grupos', team1: 'Túnez', team2: 'Japón' },
    // 21 de junio
    { stage: 'Grupos', team1: 'España', team2: 'Arabia Saudita' },
    { stage: 'Grupos', team1: 'Bélgica', team2: 'Irán' },
    { stage: 'Grupos', team1: 'Uruguay', team2: 'Cabo Verde' },
    { stage: 'Grupos', team1: 'Nueva Zelanda', team2: 'Egipto' },
    // 22 de junio
    { stage: 'Grupos', team1: 'Argentina', team2: 'Austria' },
    { stage: 'Grupos', team1: 'Francia', team2: 'Irak/Bolivia/Surinam' },
    { stage: 'Grupos', team1: 'Noruega', team2: 'Senegal' },
    { stage: 'Grupos', team1: 'Jordania', team2: 'Argelia' },
    // 23 de junio
    { stage: 'Grupos', team1: 'Portugal', team2: 'Uzbekistán' },
    { stage: 'Grupos', team1: 'Inglaterra', team2: 'Ghana' },
    { stage: 'Grupos', team1: 'Panamá', team2: 'Croacia' },
    { stage: 'Grupos', team1: 'Colombia', team2: 'RD Congo/Jamaica/N. Caledonia' },
    // 24 de junio
    { stage: 'Grupos', team1: 'Suiza', team2: 'Canadá' },
    { stage: 'Grupos', team1: 'Italia/Irlanda/Gales/Bosnia', team2: 'Qatar' },
    { stage: 'Grupos', team1: 'Marruecos', team2: 'Haití' },
    { stage: 'Grupos', team1: 'Brasil', team2: 'Escocia' },
    { stage: 'Grupos', team1: 'Sudáfrica', team2: 'Corea del Sur' },
    { stage: 'Grupos', team1: 'Dinamarca/Macedonia/Rep. Checa/Irlanda', team2: 'México' },
    // 25 de junio
    { stage: 'Grupos', team1: 'Curazao', team2: 'Costa de Marfil' },
    { stage: 'Grupos', team1: 'Ecuador', team2: 'Alemania' },
    { stage: 'Grupos', team1: 'Japón', team2: 'Ucrania/Suecia/Polonia/Albania' },
    { stage: 'Grupos', team1: 'Túnez', team2: 'Países Bajos' },
    { stage: 'Grupos', team1: 'Paraguay', team2: 'Australia' },
    { stage: 'Grupos', team1: 'Turquía/Rumania/Eslovaquia/Kosovo', team2: 'Estados Unidos' },
    // 26 de junio
    { stage: 'Grupos', team1: 'Noruega', team2: 'Francia' },
    { stage: 'Grupos', team1: 'Senegal', team2: 'Irak/Bolivia/Surinam' },
    { stage: 'Grupos', team1: 'Cabo Verde', team2: 'Arabia Saudita' },
    { stage: 'Grupos', team1: 'Uruguay', team2: 'España' },
    { stage: 'Grupos', team1: 'Egipto', team2: 'Irán' },
    { stage: 'Grupos', team1: 'Nueva Zelanda', team2: 'Bélgica' },
    // 27 de junio
    { stage: 'Grupos', team1: 'Croacia', team2: 'Ghana' },
    { stage: 'Grupos', team1: 'Panamá', team2: 'Inglaterra' },
    { stage: 'Grupos', team1: 'Colombia', team2: 'Portugal' },
    { stage: 'Grupos', team1: 'RD Congo/Jamaica/N. Caledonia', team2: 'Uzbekistán' },
    { stage: 'Grupos', team1: 'Argelia', team2: 'Austria' },
    { stage: 'Grupos', team1: 'Jordania', team2: 'Argentina' }
];

db.serialize(() => {
    console.log("Cargando los 72 partidos de la Fase de Grupos...");

    const stmt = db.prepare(`INSERT INTO matches (stage, team1, team2, is_finished) VALUES (?, ?, ?, 0)`);
    partidosFaseGrupos.forEach(partido => {
        stmt.run([partido.stage, partido.team1, partido.team2]);
    });
    stmt.finalize();

    console.log("🏆 ¡Fixture Oficial del Mundial 2026 cargado con éxito!");
});

setTimeout(() => db.close(), 2000);
