import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React from 'react'
import { Button } from "./ui/button";
import RunTestForm from "./RunTestForm";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  name: string;
  id: string
}

const ProductContainer = (props: Props) => {
  const pathName = usePathname();
  return (
    <div style={{position: "relative"}} className='relative'>
      <div className="w-[200px] h-[200px]">
        <img className="object-cover w-full h-full" src="https://www.bevi.com/static/files/0/ecommerce-default-product.png" alt="" />
      </div>
      <p style={{paddingLeft: "4px", fontWeight: "bold", position: "absolute", top: "10px", left: "6px"}}>{props.name}</p>
      {!pathName.includes("client") && <Sheet>
          <SheetTrigger asChild>
            <Button style={ { backgroundColor: "#40B5AD" } } className="px-6 whitespace-nowrap text-white border w-full">
            Run Test
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full overflow-scroll">
            <SheetHeader>
              <SheetTitle>Run New Test</SheetTitle>
            </SheetHeader>
            <RunTestForm productId={props.id} />
          </SheetContent>
        </Sheet>}
      <Link href={pathName.includes("client") ? `/client/${props.id}` : `/product/${props.id}`} style={{backgroundColor: "#0096FF", borderRadius: "5px", display: "block", textAlign: "center", width: "100%", color: "white", paddingBlock: "5px"}} >View</Link>
    </div>
  )
}

export default ProductContainer