import { useEffect, useState } from "react";
import { Button, Modal, message } from "antd";
import "./assets/style.scss";
import TaskTable from "./components/TaskTable";
import TaskForm from "./components/TaskForm";
import { getTasks, createTask, updateTask, deleteTask } from "./services/taskService";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  // Charger toutes les tâches depuis le backend
  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await getTasks();
      if (res && res.data) {
        setTasks(res.data);
      } else {
        setTasks([]);
      }
    } catch (err) {
      message.error("Erreur lors du chargement des tâches.");
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Ajouter ou modifier une tâche
  const handleSubmit = async (values) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, values);
        message.success("Tâche modifiée avec succès !");
      } else {
        await createTask(values);
        message.success("Tâche ajoutée avec succès !");
      }
      setOpenModal(false);
      setEditingTask(null);
      loadTasks(); // recharger le tableau après ajout/modif
    } catch (err) {
      message.error("Erreur lors de l’enregistrement de la tâche.");
      console.error(err);
    }
  };

  // Supprimer une tâche
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      message.success("Tâche supprimée avec succès !");
      loadTasks();
    } catch (err) {
      message.error("Erreur lors de la suppression.");
      console.error(err);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setOpenModal(true);
  };

  const handleCancel = () => {
    setOpenModal(false);
    setEditingTask(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Gestion des Tâches</h1>
      <Button
        type="primary"
        onClick={() => setOpenModal(true)}
        style={{ marginBottom: 20 }}
      >
        ➕ Ajouter une tâche
      </Button>

      <TaskTable
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      <Modal
        open={openModal}
        onCancel={handleCancel}
        footer={null}
        title={editingTask ? "Modifier la tâche" : "Nouvelle tâche"}
        destroyOnClose
      >
        <TaskForm
          initialValues={editingTask}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Modal>
    </div>
  );
}
