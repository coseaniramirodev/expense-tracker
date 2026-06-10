import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) { navigate('/login'); return }
    fetchExpenses()
  }, [])

  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:8000/expenses/', {
        headers: { Authorization: 'Bearer ' + token }
      })
      setExpenses(res.data)
    } catch (err) { console.error(err) }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:8000/expenses/',
        { title, amount: parseFloat(amount), category },
        { headers: { Authorization: 'Bearer ' + token } }
      )
      setTitle(''); setAmount(''); setCategory('')
      fetchExpenses()
    } catch (err) { console.error(err) }
  }

  const handleDelete = async (id) => {
    await axios.delete('http://localhost:8000/expenses/' + id, {
      headers: { Authorization: 'Bearer ' + token }
    })
    fetchExpenses()
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Mis Gastos</h2>
        <p>Total: ${expenses.reduce((acc, exp) => acc + exp.amount, 0).toFixed(2)}</p>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>
      <form onSubmit={handleAdd} style={{ marginBottom: 20 }}>
        <input placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input placeholder="Monto" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input placeholder="Categoría" value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <button type="submit" style={{ width: '100%', padding: 10 }}>Agregar</button>
      </form>
      {expenses.map(exp => (
        <div key={exp.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, borderBottom: '1px solid #ccc' }}>
          <span>{exp.title} - ${exp.amount} - {exp.category}</span>
          <button onClick={() => handleDelete(exp.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  )
}

export default Dashboard