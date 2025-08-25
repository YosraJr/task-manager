const db = require("../db");

// ➕ Ajouter une tâche
exports.createTask = (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Titre requis" });

    db.query("INSERT INTO tasks (title, completed) VALUES (?, ?)", [title, false], (err, result) => {
        if (err) return res.status(500).json({ message: err });
        res.status(201).json({ id: result.insertId, title, completed: false });
    });
};

// 📋 Récupérer toutes les tâches
exports.getTasks = (req, res) => {
    db.query("SELECT * FROM tasks", (err, rows) => {
        if (err) return res.status(500).json({ message: err });
        res.json(rows);
    });
};

// ✅ Marquer une tâche comme complétée
exports.updateTask = (req, res) => {
    const { id } = req.params;
    db.query("UPDATE tasks SET completed = ? WHERE id = ?", [true, id], (err, result) => {
        if (err) return res.status(500).json({ message: err });
        res.json({ message: "Tâche complétée" });
    });
};

// ❌ Supprimer une tâche
exports.deleteTask = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM tasks WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: err });
        res.json({ message: "Tâche supprimée" });
    });
};
