import ProductsList from "./products-list";

export default async function ProductsPage() {
  let products;
  // const result: any = await fetch("https://dummyjson.com/products", {
  //   cache: "force-cache",
  //   next: { tags: ["products", "component"] },
  // });
  // try {
  //   products = await result.json();
  // } catch (err) {
  //   return <div>Error loading products</div>;
  // }
  return <ProductsList />;
}
