const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./prode.db');

db.serialize(() => {
    console.log("Sembrando datos de prueba...");
    db.run(`INSERT INTO users (name, department, total_score) VALUES ('Juan Pérez', 'Ventas', 0)`);
    db.run(`INSERT INTO users (name, department, total_score) VALUES ('Ana Gómez', 'Sistemas', 0)`);
    db.run(`INSERT INTO users (name, department, total_score) VALUES ('Carlos Ruiz', 'RRHH', 0)`);
    db.run(`INSERT INTO matches (stage, team1, team2, is_finished) VALUES ('Grupos', 'Argentina', 'México', 0)`);
    db.run(`INSERT INTO predictions (user_id, match_id, pred_score_t1, pred_score_t2) VALUES (1, 1, 2, 0)`); 
    db.run(`INSERT INTO predictions (user_id, match_id, pred_score_t1, pred_score_t2) VALUES (2, 1, 2, 1)`); 
    db.run(`INSERT INTO predictions (user_id, match_id, pred_score_t1, pred_score_t2) VALUES (3, 1, 1, 1)`); 
    console.log("¡Listo! Datos cargados. Ya podés probar el sistema.");
});

db.close();
