import axios from "axios";
import React, { useEffect, useState } from "react";

//   Added _id from MongoDB to the interface
interface Customer {
  _id: string;
  name: string;
  age: number;
  isAdmin: boolean;
  email?: string;
}

const App = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  //   Added loading and error states for better UX
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");

  const fetchCustomer = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:5000/api/v1/customer");
      setCustomers(res.data.data);
    } catch (err) {
      setError("Failed to fetch customers.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCustomer = async () => {
    if (!name || !age) {
      alert("Please fill all the fields!");
      return;
    }

    try {
      const newCustomer = { name, age: Number(age), isAdmin, email };
      await axios.post("http://localhost:5000/api/v1/customer", newCustomer);
      fetchCustomer();
      setName("");
      setAge("");
      setIsAdmin(false);
      setEmail("");
    } catch (err) {
      alert("Failed to save customer.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, []);

  return (
    <div className="m-5">
      {/* FORM */}
      <div className="bg-gray-100 p-4 rounded-lg shadow mb-6">
        <h2 className="font-bold mb-3">Add Customer</h2>
        <input type="text" placeholder="Name" className="border p-2 m-1"
          value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Age" className="border p-2 m-1"
          value={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder="Email" className="border p-2 m-1"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="ml-2">
          Admin:
          <input type="checkbox" className="ml-2"
            checked={isAdmin} onChange={(e) => setIsAdmin(e.target.checked)} />
        </label>
        <button onClick={handleSaveCustomer}
          className="bg-indigo-600 text-white px-4 py-2 ml-3 rounded">
          Add
        </button>
      </div>

      {/*   Loading and error feedback */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* CUSTOMER LIST */}
      <div className="flex flex-wrap gap-5 justify-center">
        {customers.map((customer) => (
          //   Use _id instead of index for stable keys
          <div key={customer._id}
            className="card bg-white w-72 p-6 rounded-lg shadow-lg border-t-8 border-indigo-600">
            <h1 className="text-lg font-extrabold text-gray-800 border-b pb-2 mb-4">
              Name: {customer.name || "N/A"}
            </h1>
            <p className="text-gray-700 font-semibold my-1">
              {/*  Use ?? instead of || so age: 0 doesn't show "N/A" */}
              Age: {customer.age ?? "N/A"}
            </p>
            <p className="text-gray-700 font-semibold my-1">
              Admin: {customer.isAdmin ? "YES" : "NO"}
            </p>
            <p className="text-gray-700 font-semibold my-1">
              Email: {customer.email || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;