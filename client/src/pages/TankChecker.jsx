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

    const check = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    const items = rows.filter((r) => r.name).map((r) => ({ name: r.name, qty: Number(r.qty) }));
    if (items.length === 0) return setError('Please choose at least one fish.');
    setLoading(true);
    try {
      const res = await api.post('/compat/check', { tankLitres: Number(tank), items });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const field = 'rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-white outline-none focus:border-cyan-300';
 
  return (
    <section className='mx-auto max-w-3xl px-4 py-10 text-white'>
        <h1 className="text-3xl font-bold">Tank Compatibility Checker</h1>
        <p className="mt-2 text-white/70">
        Tell us your tank size and the fish you want. We check tank size, water, behaviour and group size.
        </p>

        <form onSubmit={check} className="mt-6 space-y-4 rounded-2xl border border-white/20 bg-white/10 p-5">
            <label className='block'>
                <span className='text-white/70 text-sm'>Tank Size (Litres)</span>
                <input type="number" min="5" max="10000" value={tank} onChange={(e) => setTank(e.target.value)} className={`${field} mt-1 w-40 block`} />
            </label>

            <div className="space-y-2">
            <span className="text-sm text-white/70">Fish you want to keep</span>
            {rows.map((row, i) => (
                <div key={i} className="flex gap-2">
                <select value={row.name} onChange={(e) => updateRow(i, 'name', e.target.value)} className={`${field} flex-1`}>
                    <option value="" className="text-black">Choose a fish...</option>
                    {species.map((s) => (
                    <option key={s.key} value={s.name} className="text-black">{s.name}</option>
                    ))}
                </select>
                <input type="number" min="1" max="100" value={row.qty} onChange={(e) => updateRow(i, 'qty', e.target.value)} className={`${field} w-20`} aria-label="Quantity" />
                <button type="button" onClick={() => removeRow(i)} className="rounded-lg border border-white/20 px-3 hover:bg-white/10" aria-label="Remove fish">✕</button>
                </div>
            ))}
            <button type="button" onClick={addRow} className="text-sm text-cyan-300 hover:underline">+ Add another fish</button>
            </div>

            {error && <p className="text-red-300">{error}</p>}

            <button type="submit" disabled={loading} className="rounded-full bg-cyan-400 px-6 py-2 font-semibold text-slate-900 hover:bg-cyan-300 disabled:opacity-60">
            {loading ? 'Checking...' : 'Check compatibility'}
            </button>
        </form>

        {result && (
        <div className={`mt-6 rounded-2xl border p-5 ${STYLE[result.level].box}`}>
          <h2 className="text-xl font-semibold">{STYLE[result.level].title}</h2>
          <p className="mt-1 text-sm opacity-80">
            Water needed for these fish: about {result.litresNeeded} L (your tank: {tank} L)
          </p>
          <ul className="mt-3 space-y-2">
            {result.issues.map((it, i) => (
              <li key={i} className="flex gap-2">
                <span className={STYLE[it.level].dot}>●</span>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs opacity-70">This is a general guide. Ask our team if you are not sure.</p>
        </div>
      )}
    </section>
  )
}

export default TankChecker