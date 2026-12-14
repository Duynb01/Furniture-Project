import ProductDetail from "@/components/ProductDetail";
import { getProductById } from "@/lib/api/apiProduct";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = await getProductById(id);
  if (!product?.active) return { title: "Không tìm thấy sản phẩm" };
  return {
    title: product.name,
    description: product?.description || "",
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  // Sản phẩm đã tắt (active = false) thì không cho xem qua link trực tiếp
  if (!product?.active) notFound();
  return (
    <div className="p-6">
      <ProductDetail product={product} />
    </div>
  );
}
