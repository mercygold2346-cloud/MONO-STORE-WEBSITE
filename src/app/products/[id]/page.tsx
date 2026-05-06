import { ProductDetailsView } from "@/components/product/product-details-view";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <ProductDetailsView productId={id} />
    </div>
  );
}
