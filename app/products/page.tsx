import ProductsList from "./products-list";

export default async function ProductsPage() {
  const result: any = await fetch("https://dummyjson.com/products");
  const products = await result.json();
  
  return <ProductsList productsList={products.products} />;
}
