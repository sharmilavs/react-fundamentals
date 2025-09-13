import "./App.css"
import { useState } from "react"
function App() {
  const [count, setCount] = useState(0)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const handleClick = (name) => {
    console.log("You clicked the button")
    alert("Hello " + name);
  }
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Email:${formData.email}\nPassword:${formData.password}\nYou are logged in`)
  }

  const handleEmail = (event) => {
    setEmail(event.target.value)
  }
  const handlePassword = (event) => {
    setPassword(event.target.value)
  }
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
    console.log(count)
  }

  return (

    <div className="maincontainer">
      <p>{count}</p>
      <button onClick={handleIncrement}>Increment</button>
      <form onSubmit={handleSubmit}>
        <p>Press the button</p>
        <input type="text" name="myName" placeholder="Type your name" onChange={handleChange} />
        <input type="text" name="email" placeholder="Type your email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Enter your password" onChange={handleChange} />
        <button onClick={() => handleClick("Your response has been submitted")}>Click the button</button>
        <button type="submit">Login</button>
      </form>
    </div>





  )
}

export default App