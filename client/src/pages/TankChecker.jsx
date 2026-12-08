import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'

const STYLE = {
  green: { box: 'border-green-400 bg-green-500/15 text-green-200', dot: 'text-green-400', title: 'Good match' },
  orange: { box: 'border-amber-400 bg-amber-500/15 text-amber-200', dot: 'text-amber-400', title: 'Possible with care' },
  red: { box: 'border-red-400 bg-red-500/15 text-red-200', dot: 'text-red-400', title: 'Not recommended' },
};

const TankChecker = () => {

    const [params] = useSearchParams();
    const [species, setSpecies] = useState([]);
    const [tank, setTank] = useState(100);
    const [rows, setRows] = useState([{ name: '', qty: 1 }]);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/compat/species').then((res) => {
            setSpecies(res.data);
            const wanted = (params.get('fish') || '').toLowerCase();
            const match = res.data.find((s) => wanted && wanted.includes(s.name.toLowerCase()));
            if (match) setRows([{ name: match.name, qty: 1 }]);
        })
        .catch(() => setError('Could not load the fish list. Is the server running?'));
    }, [params]);

    const updateRow = (i, field, value) =>
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));
    const addRow = () => rows.length < 10 && setRows((r) => [...r, { name: '', qty: 1 }]);
    const removeRow = (i) => setRows((r) => (r.length > 1 ? r.filter((_, idx) => idx !== i) : r));


  return (
    <div>TankChecker</div>
  )
}

export default TankChecker