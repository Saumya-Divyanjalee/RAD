import axios from "axios"
import React, { useEffect, useState } from "react"

const App = () => {
  const [customers, setCustomers] = useState([])

  const fetchCustomer = async () => {
    // fetch
    // promise -> future result, object
    try {
      const res: any = await axios.get("http://localhost:5000/api/v1/customer")
      console.log(res)
      setCustomers(res.data.data)
    } catch (err) {
      console.error(err)
    }
  }

  // const fetchCustomer = () => {
  //   const res = axios.get("http://localhost:5000/api/v1/customer")
  //   res
  //     .then((result) => {
  //       setCustomers(result.data.data)
  //     })
  //     .catch((err) => {
  //       console.error(err)
  //     })
  // }

  // mounting
  // render
  useEffect(() => {
    fetchCustomer()
  }, [])

  return (
    <div>
      {customers.map((customer: any) => (
        <div>
          <h1>Name: {customer?.name || "N/A"}</h1>
          <p>Age: {customer?.age || "N/A"}</p>
          <p>Admin: {customer?.isAdmin}</p>
          <p>Email: {customer?.email || "N/A"}</p>
        </div>
      ))}
    </div>
  )
}

export default App
