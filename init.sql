-- Tabla de Empleados
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    department TEXT NOT NULL,
    total_score INTEGER DEFAULT 0
);

-- Tabla del Fixture (Partidos)
CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    stage TEXT NOT NULL, -- 'Grupos', 'Octavos', 'Cuartos', etc.
    team1 TEXT NOT NULL, -- Ej: 'Argentina' (En octavos empezará como '1A' hasta que se defina)
    team2 TEXT NOT NULL,
    real_score_t1 INTEGER,
    real_score_t2 INTEGER,
    is_finished BOOLEAN DEFAULT 0
);

-- Tabla de Predicciones (El Prode de cada empleado)
CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    match_id INTEGER,
    pred_score_t1 INTEGER,
    pred_score_t2 INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(match_id) REFERENCES matches(id)
);
