import React from 'react';
import VocabCard from "./vocabCard";

const VocabGrid = ({items,onItemClick}) => {
  return (
    <div className="grid grid-cols-5 gap-5">
        {items.map((item,index) =>(
            <VocabCard
              key={item.id}
              item={item}
              index={index}
              onClick = {()=> onItemClick(item)}

            />
        )) }
    </div>
    
  )
}

export default VocabGrid;