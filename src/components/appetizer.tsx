import React from 'react';
import { Link } from 'react-router-dom';

export default function Appetizer() {
  return (

<div>

    
 <div className="flex flex-row">
  <div className="basis-64">
    <img
    src="/assets/domoro.imgs/akara.jpeg"
    alt='Akara' 
    className='w-full md:w-1/2 h-55 object-cover rounded-xl '
    />
  </div>


  <div className="basis-64">
    <img
    src="/assets/domoro.imgs/Nem_rolls.jpg"
    alt='Nem(Spring Rolls)' 
    className='w-full md:w-1/2 h-55 object-cover rounded-xl '
    />
  </div>

  <div className="basis-64">
    <img
    src="/assets/domoro.imgs/meat_pie.jpg"
    alt='Fish Pie' 
    className='w-full md:w-1/2 h-55 object-cover rounded-xl '
    />
  </div>
</div>

   </div>

 );
}
