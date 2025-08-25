import { Form, Input, DatePicker, Select, Button } from "antd";
import dayjs from "dayjs";

export default function TaskForm({ initialValues, onSubmit, onCancel }) {
    const [form] = Form.useForm();

    return (
        <Form
            form={form}
            initialValues={{
                ...initialValues,
                execution_date: initialValues?.execution_date
                    ? dayjs(initialValues.execution_date)
                    : null,
            }}
            onFinish={(values) => {
                const taskWithId = {
                    id: crypto.randomUUID(),
                    ...values,
                    execution_date: values.execution_date
                        ? values.execution_date.format("YYYY-MM-DD HH:mm:ss")
                        : null,
                };

                onSubmit(taskWithId);

                form.resetFields(); // Réinitialiser le formulaire
            }}
            layout="vertical"
        >
            <Form.Item name="title" label="Titre" rules={[{ required: true }]}>
                <Input />
            </Form.Item>

            <Form.Item name="description" label="Description">
                <Input.TextArea />
            </Form.Item>

            <Form.Item
                name="execution_date"
                label="Date & Heure"
                rules={[{ required: true }]}
            >
                <DatePicker showTime format="YYYY-MM-DD HH:mm" />
            </Form.Item>

            <Form.Item
                name="action_type"
                label="Type d’action"
                rules={[{ required: true }]}
            >
                <Select>
                    <Select.Option value="email">Envoi Email</Select.Option>
                    <Select.Option value="script">Déclenchement Script</Select.Option>
                    <Select.Option value="reminder">Rappel</Select.Option>
                </Select>
            </Form.Item>

            <div className="flex gap-2">
                <Button type="primary" htmlType="submit">
                    Enregistrer
                </Button>
                <Button onClick={onCancel}>Annuler</Button>
            </div>
        </Form>
    );
}
