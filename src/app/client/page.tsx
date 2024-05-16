"use client";

import { auth } from "@/auth";
import ProductContainer from "@/components/ProductContainer";
import { getProducts } from "@/lib/api-calls";
import { IProduct } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Home () {
  const [products, setProducts] = useState<IProduct[]>([])

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_PRODUCTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getProducts();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setProducts(data);
      }

      return data;
    },
  });

  if(isLoading){
    return (
      <div>Loading...</div>
    )
  };

  const styles = {
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px", 
    marginLeft: "20px",
    marginTop: "20px"
  };

  return (
    <div style={styles} className="">
      {products.map((product, key)=> (
        <div className="border" key={key}>
          <ProductContainer name={product.name} id={product.id} />
        </div>
      ))}
    
    </div>
  );
}
