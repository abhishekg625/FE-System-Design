import React from 'react'
import { accordianData } from '../constants/AccordianData'

const Accordians = () => {

    const [isOpenIndex, setIsOpenIndex] = React.useState<number | null>(null)

    const handleClick = (index: number) => {
        setIsOpenIndex(isOpenIndex === index ? null : index)
        console.log('Accordian clicked')
    }
  return (
    <div>
      <h2>Accordian Example</h2>
      <div>{accordianData.map((item,index) => (
        <div onClick={() => {handleClick(index)}} key={index} >
        
          <div style={{border: '1px solid black', margin: '10px', padding: '10px', cursor: 'pointer'}}>
            <h3>{item.title}{isOpenIndex === index ? <span> ▲ </span> : <span> ▼ </span>}</h3>
             { isOpenIndex === index && (
            <p>{item.content}</p>
             )}
          </div>
        </div>
      ))}</div>
    </div>
  )
}

export default Accordians