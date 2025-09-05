export default function ProductImage({ product }: { product: any }) {
  return (
    <img
      src={product.images?.[0]}
      alt={product.name}
      className="w-full h-48 object-cover"
    />
  );
}
