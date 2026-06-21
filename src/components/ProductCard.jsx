import { Card, Button, Popconfirm, Typography } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../api/productsApi";

const { Paragraph, Text } = Typography;

const ProductCard = ({ product }) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  return (
    <Card
      hoverable
      style={{
        borderRadius: 16,
        height: "100%",
      }}
    >
      <Typography.Title level={4}>
        {product.title}
      </Typography.Title>

      <Paragraph ellipsis={{ rows: 3 }}>
        {product.description}
      </Paragraph>

      <Text strong style={{ fontSize: 18 }}>
        {product.price} сом
      </Text>

      <div style={{ marginTop: 20 }}>
        <Popconfirm
          title="Удалить товар?"
          onConfirm={() => mutate(product.id)}
        >
          <Button
            danger
            icon={<DeleteOutlined />}
            loading={isPending}
            block
          >
            Удалить
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default ProductCard;