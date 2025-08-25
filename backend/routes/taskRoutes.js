const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/TaskController");

router.post("/", TaskController.createTask);   // Ajouter une tâche
router.get("/", TaskController.getTasks);      // Récupérer toutes
router.put("/:id", TaskController.updateTask); // Mettre à jour
router.delete("/:id", TaskController.deleteTask); // Supprimer

module.exports = router;
