import { useState } from "react";

interface User {
  name: string;
  age: number;
  email: string;
}

const App = () => {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number>(0);
  const [email, setEmail] = useState<string>("");

  const [userList, setUserList] = useState<User[]>([]); // list of users

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  

    if (!name || !email || !age) {
      return alert("Please fill all fields...");
    }

    const user: User = { name, age, email }; // correct object
    //fetch()
    setUserList(prev => [...prev, user]); // add user to list

    // clear form
    setName("");
    setAge(0);
    setEmail("");
  };

  return (
    <div>
      <h4>Form Data:</h4>
      <h4>Name: {name}</h4>
      <h4>Age: {age}</h4>
      <h4>Email: {email}</h4>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <button type="submit">Submit</button>
      </form>

      <h4>All Users:</h4>
      <ul>
        {userList.map((u, i) => (
          <li key={i}>
            {u.name} - {u.age} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;