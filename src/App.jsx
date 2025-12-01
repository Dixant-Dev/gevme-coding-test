import { useState } from "react"
import "./App.css"

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  })

  const [tableData, setTableData] = useState([])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const existingEmail = tableData.find(
      (item) => item.email === formData.email
    )

    if (existingEmail) {
      const updatedData = tableData.map((item) =>
        item.email === formData.email
          ? { ...item, count: item.count + 1 }
          : item
      )
      setTableData(updatedData)
    } else {
      setTableData([...tableData, { ...formData, count: 1 }])
    }
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
    })
  }
  return (
    <>
      <h1>User Form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          First Name:
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
        </label>
        <br />

        <label>
          Last Name:
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
        </label>
        <br />

        <label>
          Email:
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
      <br />
      <table border="1">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Submission Count</th>
          </tr>
        </thead>
        <tbody>
          {tableData &&
            tableData.map((row, index) => (
              <tr key={index}>
                <td>{row.firstName}</td>
                <td>{row.lastName}</td>
                <td>{row.email}</td>
                <td>{row.count}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  )
}

export default App
