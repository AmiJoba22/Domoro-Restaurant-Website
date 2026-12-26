import React from 'react';
import { Link } from 'react-router-dom';

export default function Appetizer() {
  return (

<div>

    
 <div className="flex flex-row py-15 items-center justify-between h-screen ">
  <div className="basis-64">
    <img
    src="/assets/domoro.imgs/akara.jpeg"
    alt='Akara' 
    className='w-full md:w-3/3 h-75 object-cover rounded-xl '
    />
    <div className="itm-info bg-[#842b2b] rounded-xl flex items-center h-32">
      <p> Akara </p>
      <p>Price: $5.50 </p>
      <button className='bg-[#842b2b]'> Learn More </button>
    </div>
  </div>


  <div className="basis-64 ">
    <img 
    src="/assets/domoro.imgs/Nem_rolls.jpg"
    alt='Nem(Spring Rolls)' 
    className='w-full md:w-3/3 h-75 object-cover rounded-xl '
    />
    <div className="itm-info bg-[#842b2b] rounded-xl flex items-center h-32">
      <p> Nem (Spring Rolls)</p>
      <p>Price: $5.50 </p>
      <button className='bg-[#842b2b]'> Learn More </button>
    </div>
  </div>

  <div className="basis-64">
    <img
    src="/assets/domoro.imgs/meat_pie.jpg"
    alt='Fish Pie' 
    className='w-full md:w-3/3 h-75 object-cover rounded-xl '
    />
     <div className="itm-info bg-[#842b2b] rounded-xl flex items-center h-32">
      <p> Nem (Spring Rolls)</p>
      <p>Price: $5.50 </p>
      <button className='bg-[#842b2b]'> Learn More </button>
      </div>
  </div>
</div>

   </div>

 );
}
