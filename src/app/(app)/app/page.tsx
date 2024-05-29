"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { auth } from "@/auth";
import ProductComponent from "@/components/ProductComponent";
import StatsComponent from "@/components/StatsComponent";
import { getProducts, getResults, getTests } from "@/lib/api-calls";
import { IProduct, IResult, ITest } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { BatchTable } from "../test/data-table";
import { testColumns } from "../test/columns";
import { Button } from "@/components/ui/button";
import NewProductForm from "@/components/NewProductForm";
import NewTestForm from "@/components/NewTestForm";
import { LuBackpack, LuHome, LuTestTube } from "react-icons/lu";


export default function AppPage () {
  // const session = await auth();
  const [products, setProducts] = useState<IProduct[]>([])
  const [tests, setTests] = useState<ITest[]>([]);
  const [results, setResults] = useState<IResult[]>([]);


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

  useQuery({
    queryKey: [QUERY_KEY.GET_ALL_RESULTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getResults();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setResults(data);
      }

      return data;
    },
  });

  const { isLoading: isLoadingTest } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_TESTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getTests();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setTests(data);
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
    gap: "20px"
  };

  const sytles1 = {
    height: "111px",
    marginBottom: "6px",
    border: "1px solid #ccccc",
    backgroundColor: "#F5F5F5",
    marginLeft: "-28px",
    marginTop: "-23px",
    width: "105%",
  }

  const btn = {
    backgroundColor: "#007B51",
    height: "36px"
  }

  const stats = [
    {
      stat: products.length,
      category: "Products",
      icon: <LuBackpack color='#18BA83' size={50} />
    },
    {
      stat: tests.length,
      category: "Tests",
      icon: <LuTestTube color='#18BA83' size={50} />
    },
    {
      stat: results.length,
      category: "Results",
      icon: <LuHome color='#18BA83' size={50} />
    },
  ];

  return (
    <div style={{backgroundColor: ""}} className="">
      <div style={sytles1} className="flex justify-between items-center px-6">
        <p>Hello Elvis</p>
        <div className="flex gap-4">
          <div className="flex">
            <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button style={btn} className="px-6 whitespace-nowrap text-white border">
                  New Product
                  </Button>
                </SheetTrigger>

                <SheetContent className="w-2/3 sm:w-full">
                  <SheetHeader>
                    <SheetTitle>Create New Product</SheetTitle>
                  </SheetHeader>
                  <NewProductForm />
                </SheetContent>
              </Sheet>
            </div>
            <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button style={btn} className="px-6 whitespace-nowrap text-white border">
                New Test
                </Button>
              </SheetTrigger>

              <SheetContent className="w-2/3 sm:w-full">
                <SheetHeader>
                  <SheetTitle>Create New Test</SheetTitle>
                </SheetHeader>
                <NewTestForm />
              </SheetContent>
            </Sheet>
          </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        {stats.map((stat => {
          return <StatsComponent stat={stat.stat} icon={stat.icon} category={stat.category} />
        }))}
      </div>
      <div className="flex gap-4 overflow-x-scroll" style={{marginBlock: "20px"}}>
        {products.map(product => {
         return <ProductComponent name={product.name} id={product.id} />
        })}
      </div>
      <div style={{marginBlock: "30px", boxShadow: "1px 1px 2px 2px #ccc", padding: "10px"}}>
        <h2 style={{fontWeight: "bold", fontSize: "18px"}}>Tests</h2>
        <BatchTable columns={testColumns} data={tests} />
      </div>
    
    </div>
  );
}
