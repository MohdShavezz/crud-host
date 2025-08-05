import { useEffect, useState } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';

const API = '/api/users';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  const handleSubmit = async (data) => {
    if (editingUser) {
      await axios.put(`${API}/${editingUser._id}`, data);
    } else {
      await axios.post(API, data);
    }
    setEditingUser(null);
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>CRUD App</h2>
      <UserForm onSubmit={handleSubmit} initial={editingUser} />
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.name} ({u.email}){' '}
            <button onClick={() => setEditingUser(u)}>Edit</button>{' '}
            <button onClick={() => handleDelete(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
