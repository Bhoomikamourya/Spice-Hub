import React from 'react'
import {data} from '../restApi.json'
const Menu = () => {
  return (
 <section className='menu' id='menu'>
    <div className="container">
        <div className="heading_section">
            <h1 className='heading'>POPULAR DISHES</h1>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</p>
        </div>
        <div className="dishes_container">
{

    data[0].dishes.map(element =>{
return(
    <div className='card' key={element.id}>
        <img src={element.image} alt={element.title} />
        <h3>{element.title}</h3>
        <button>{element.category}</button>
         </div>
)
    })
}
        </div>
    </div>
 </section>
  )
}

export default Menu
