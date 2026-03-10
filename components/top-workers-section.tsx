"use client"

import { useEffect, useState } from "react"

export function TopWorkersSection(){

  const [workers,setWorkers] = useState([])
  const [profession,setProfession] = useState("")
  const [location,setLocation] = useState("")

  const fetchWorkers = async ()=>{

    let url = "http://localhost:5000/api/workers"

    if(profession || location){
      url += `?profession=${profession}&location=${location}`
    }

    const res = await fetch(url)
    const data = await res.json()

    setWorkers(data)
  }

  useEffect(()=>{
    fetchWorkers()
  },[])

  return(

    <section className="max-w-7xl mx-auto py-20">
      <div className="grid md:grid-cols-3 gap-6">

        {workers.map((worker:any)=>(
          <div
          key={worker._id}
          className="border p-6 rounded-lg shadow">

            <h3 className="text-xl font-bold">
              {worker.name}
            </h3>

            <p>Profession: {worker.profession}</p>
            <p>Experience: {worker.experience}</p>
            <p>Location: {worker.location}</p>

            <p className="text-blue-600">
              📞 {worker.phone}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}