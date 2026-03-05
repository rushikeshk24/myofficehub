import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { UserService } from '../services/api';

export default function Users() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await UserService.list();
      setRows(
        res.data.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          role: u.role,
          status: u.isActive ? 'Active' : 'Disabled',
        }))
      );
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <>
      <Navbar title="Users" subtitle="Manage admin and staff accounts" />
      <Table
        columns={columns}
        rows={rows}
        emptyLabel={loading ? 'Loading users…' : 'No users found'}
      />
    </>
  );
}

