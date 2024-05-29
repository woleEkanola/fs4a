import React from 'react'
import { IconType } from 'react-icons';

type Props = {
  icon: IconType;
  stat: number;
  category: string;
}

const StatsComponent = (props: Props) => {
  return (
    <div style={{border: "1px solid #18BA83", width: "100%", height: "180px", backgroundColor: "#ECFFF8", marginBlock: "20px", boxShadow: "1px 1px 2px #ECFFF8", padding: "20px", paddingInline: "40px", borderRadius: "20px"}} className='flex justify-center items-center gap-2 border border-[#18BA83]'>
      <div className='flex items-center gap-4'>
        <div style={{borderRadius: "50%", backgroundColor: "#fff", padding: "18px"}}>
          <props.icon color='#18BA83' size={50} />
        </div>
        <div>
          <p style={{color: "#18BA83", fontWeight: "bold", fontSize: "24px"}} className='' >{props.stat}</p>
          <p className='text-xs'>Total {props.category}</p>
        </div>
      </div>
    </div>
  )
}

export default StatsComponent