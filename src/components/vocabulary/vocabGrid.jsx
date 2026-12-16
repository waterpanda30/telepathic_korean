import React from 'react';
import VocabCard from "./vocabCard";

const VocabGrid = ({items,onItemClick}) => {
  return (
    <div className="grid grid-cols-5 gap-3">
        {items.map((item) =>(
            <VocabCard
              key={item.id}
              item={item}
              onClick = {()=> onItemClick(item)}

            />
        )) }
    </div>
    
  )
}

export default VocabGrid;