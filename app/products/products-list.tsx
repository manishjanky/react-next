"use client";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store/store";
import { lazy, Suspense, useEffect, useState } from "react";
import { getProducts, selectProductsState } from "./products-slice";

const ProductImage = lazy(() => import("./product-image"));

export default function ProductsList({ productsList }: { productsList?: any }) {
  const dispatch = useAppDispatch();
  const { status, products, error } = useSelector(selectProductsState);
  const [prods, setProds] = useState(productsList || []);

  const fetchProducts = async () => {
    try {
      const result: any = await fetch("/api/products", {
        cache: "no-store",
        // headers: {
        //   Authorization: `Bearer ${JSON.parse(
        //     sessionStorage.getItem("accessToken") || '""'
        //   )}`,
        // },
      });
      const data = await result.json();
      setProds(data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };
  useEffect(() => {
    // Dispatch an action to fetch products if needed
   //  if (status === "idle" && productsList?.length === 0) {
      fetchProducts();
    // }
  }, []);

  return (
    <div className="w-full mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products List</h1>
      {prods.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {prods.map((product: any) => (
            <div key={product.id} className="border overflow-hidden rounded-lg">
              <Suspense fallback={<div>Loading...</div>}>
                <ProductImage product={product} />
              </Suspense>
              <div className="p-4">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <p className="text-gray-600">{product.description}</p>
                <p className="text-xl font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
