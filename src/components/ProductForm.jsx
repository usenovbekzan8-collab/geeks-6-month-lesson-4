import { Button, Card, Form, Input, InputNumber, message } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../api/productsApi";

const ProductForm = () => {
  const [form] = Form.useForm();
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });

      message.success("Товар успешно добавлен");
      form.resetFields();
    },
    onError: () => {
      message.error("Ошибка при создании товара");
    },
  })

  const onFinish = (values) => {
    mutate(values);
  }

  return (
    <Card
      title="Добавить товар"
      style={{
        marginBottom: 30,
        borderRadius: 16,
      }}
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Название"
          name="title"
          rules={[{ required: true }]}
        >
          <Input placeholder="Введите название" />
        </Form.Item>

        <Form.Item
          label="Описание"
          name="description"
          rules={[{ required: true }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item
          label="Цена"
          name="price"
          rules={[{ required: true }]}
        >
          <InputNumber
            style={{ width: "100%" }}
            min={0}
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          loading={isPending}
          size="large"
        >
          Добавить товар
        </Button>
      </Form>
    </Card>
  )
}

export default ProductForm;