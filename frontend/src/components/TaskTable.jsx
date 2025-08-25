import { Table, Button, Popconfirm } from "antd";
import dayjs from "dayjs";

export default function TaskTable({ tasks, onEdit, onDelete }) {
    const columns = [
        {
            title: "Titre",
            dataIndex: "title",
            key: "title",
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Date d’exécution",
            dataIndex: "execution_date",
            key: "execution_date",
            render: (date) => dayjs(date).format("DD/MM/YYYY HH:mm"),
        },
        {
            title: "Action",
            dataIndex: "action_type",
            key: "action_type",
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
                <>
                    <Button
                        onClick={() => onEdit(record)}
                        style={{ marginRight: 8 }}
                    >
                        Modifier
                    </Button>
                    <Popconfirm
                        title="Supprimer cette tâche ?"
                        onConfirm={() => onDelete(record.id)}
                        okText="Oui"
                        cancelText="Non"
                    >
                        <Button danger>Supprimer</Button>
                    </Popconfirm>
                </>
            ),
        },
    ];

    return <Table dataSource={tasks} columns={columns} rowKey="id" />;
}
