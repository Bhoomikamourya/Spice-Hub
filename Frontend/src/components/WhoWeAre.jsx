import React from 'react'
import restApi from '../restApi.json'

const WhoWeAre = () => {
  return (
    <section className='who_we_are' id='who_we_are'>
      <div className="container">

        <div className="text_banner">
          {restApi.data[0].who_we_are.slice(0, 2).map(element => (
            <div className="card" key={element.id}>
              <h1 style={{fontWeight: 300}} className='heading'>{element.number}</h1>
              <p>{element.title}</p>
            </div>
          ))}
        </div>

        <div className="image_banner">
          <img src='/center.svg' alt='center' className='gradient_bg' />
          <img src="/whoweare.png" alt='who' />
        </div>

        <div className="text_banner">
          {restApi.data[0].who_we_are.slice(2).map(element => (
            <div className="card" key={element.id}>
              <h1 style={{fontWeight: 300}} className='heading'>{element.number}</h1>
              <p>{element.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhoWeAre