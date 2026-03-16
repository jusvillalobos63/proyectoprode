// Endpoint Nuevo: Ver todas las apuestas de un partido específico (Auditoría)
app.get('/api/admin/auditoria/:match_id', (req, res) => {
    const sql = `
        SELECT u.name, u.department, p.pred_score_t1, p.pred_score_t2 
        FROM predictions p
        JOIN users u ON p.user_id = u.id
        WHERE p.match_id = ?`;
    
    db.all(sql, [req.params.match_id], (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});
