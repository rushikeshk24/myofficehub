import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { ProductService } from '../services/api';

export default function Products() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await ProductService.list();
      setRows(
        res.data.map((p) => ({
          id: p._id,
          name: p.name,
          sku: p.sku || '—',
          price: p.price,
          stock: p.stock,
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
    { key: 'name', label: 'Product' },
    { key: 'sku', label: 'SKU' },
    {
      key: 'price',
      label: 'Price',
      render: (row) =>
        new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0,
        }).format(row.price ?? 0),
    },
    { key: 'stock', label: 'Stock' },
  ];

  return (
    <>
      <Navbar title="Products" subtitle="Catalog overview across marketplaces" />
      <Table
        columns={columns}
        rows={rows}
        emptyLabel={loading ? 'Loading products…' : 'No products found'}
      />
    </>
  );
}

