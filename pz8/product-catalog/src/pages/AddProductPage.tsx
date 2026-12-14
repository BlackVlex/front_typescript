import { useNavigate } from "react-router";
import type { Product } from "../types/Product";
import ProductForm from "../components/ProductForm";

interface AddProductPageProps {
  onAddProduct: (product: Product) => void;
}

function AddProductPage({ onAddProduct }: AddProductPageProps) {
  const navigate = useNavigate();

  function handleAddProduct(product: Product) {
    onAddProduct(product);
    navigate("/products");
  }

  return (
    <section className="page-section">
      <ProductForm onAddProduct={handleAddProduct} />
    </section>
  );
}

export default AddProductPage;
