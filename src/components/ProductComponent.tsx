import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React from 'react'
import { Button } from "./ui/button";
import RunTestForm from "./RunTestForm";
import Link from "next/link";

type Props = {
  name: string;
  id: string;
  image: string;
}

const ProductComponent = (props: Props) => {
  return (
    <div style={{width: "200px", borderRadius: "18px", marginBlock: "16px"}}>
      <img src={props.image} alt='prodImg' style={{width: "252px", height: "170px", objectFit: "cover", borderRadius: "18px 18px 0px 0px"}}  />

      <div className='flex flex-col gap-2' style={{ padding: "16px", backgroundColor: "#ECFFF8"}}>
      <p style={{ top: 6, left: 6, color: "#18BA83", fontWeight: "bold"}}>{props.name}</p>
      <Sheet>
        <SheetTrigger asChild>
            <Button style={ { backgroundColor: "#18BA83", borderRadius: "10px", width: "100%", color: "white", paddingInline: "10px", paddingBlock: "4px" } } className="px-6 whitespace-nowrap text-white border w-full">
            Run Test
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full overflow-scroll">
            <SheetHeader>
              <SheetTitle>Run New Test</SheetTitle>
            </SheetHeader>
            <RunTestForm productId={props.id} />
          </SheetContent>
      </Sheet>
      <Link href={`/product/${props.id}`} >
        <button style={{backgroundColor: "#18BA83", borderRadius: "10px", width: "100%", color: "white", paddingInline: "10px", paddingBlock: "6px"}}>View</button>
      </Link>

      </div>
    </div>
  )
}

export default ProductComponent