import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { OrderService } from '../services/api';

export default function Orders() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await OrderService.list();
      setRows(
        res.data.map((o) => ({
          id: o._id,
          customer: o.user?.name || '—',
          status: o.status,
          items: o.items?.length || 0,
          total: o.totalAmount,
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
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'status', label: 'Status' },
    { key: 'items', label: 'Items' },
    {
      key: 'total',
      label: 'Total',
      render: (row) =>
        new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0,
        }).format(row.total ?? 0),
    },
  ];

  return (
    <>
      <Navbar title="Orders" subtitle="Track fulfillment across channels" />
      <Table
        columns={columns}
        rows={rows}
        emptyLabel={loading ? 'Loading orders…' : 'No orders found'}
      />
    </>
  );
}

