import React from 'react'
import {data} from "../restApi.json"


const Team = () => {
  return (
    <div>
      return
      <section className='team' id='team'>
        <div className='container'>
            <div className="heading_section">
                <h1 className='heading'>OUR TEAM</h1>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only</p>
            </div>
            <div className='team-container'>
                {
                    data[0].team.map(element=>{
                        return(
                            <div className="card" key={element.id}>
                                <img src={element.image} alt={element.name} />
                                <h3>{element.name} </h3>
                                <p>{element.designation}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
      </section>
    </div>
  )
}

export default Team
