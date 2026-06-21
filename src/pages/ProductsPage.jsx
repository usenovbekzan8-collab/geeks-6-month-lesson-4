import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";

import {
  Row,
  Col,
  Typography,
  Spin,
  Empty,
  Alert,
} from "antd";

import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

const { Title } = Typography;

const ProductsPage = () => {
  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: 100,
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        type="error"
        message="Ошибка загрузки товаров"
      />
    );
  }

  return (
    <div
      style={{
        maxWidth: 1300,
        margin: "0 auto",
        padding: 30,
      }}
    >
      <Title level={2}>🛍 Каталог товаров</Title>

      <ProductForm />

      {data.length === 0 ? (
        <Empty description="Товаров пока нет" />
      ) : (
        <Row gutter={[24, 24]}>
          {data.map((product) => (
            <Col
              xs={24}
              sm={12}
              md={8}
              lg={6}
              key={product.id}
            >
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default ProductsPage;