import React, { useEffect, useState } from 'react';
import { DigimonCard } from './components/DigimonCard';

export const App = () => {
const [list, setList] = useState([]);
const [name, setName] = useState('');
const [image, setImage] = useState('');
const [error, setError] = useState('');

useEffect(() => {
fetch('https://digi-api.com/api/v1/digimon?pageSize=10')
.then(res => res.json())
.then(data => {
const digimons = data.slice(0, 10).map((d, idx) => ({
id: `api-${idx}`,
name: d.name,
image: d.img,
source: 'API'
}));
setList(digimons);
})
.catch(err => setError('Error al cargar Digimon desde API'));
}, []);

const handleAdd = (e) => {
e.preventDefault();
if (!name.trim() || !image.trim().startsWith('http')) {
setError('Por favor ingresa un nombre y una URL válida');
return;
}

const newDigimon = {
id: `local-${Date.now()}`,
name,
image,
source: 'LOCAL'
};

setList([...list, newDigimon]);
setName('');
setImage('');
setError('');
};

const handleDelete = (id) => {
setList(list.filter(d => d.id !== id));
};

return (
<div style={{ fontFamily: 'Arial' }}>
<h1>Digimon List Builder</h1>

<form onSubmit={handleAdd} style={{ marginBottom: '20px' }}>
<input
type="text"
placeholder="Nombre"
value={name}
onChange={(e) => setName(e.target.value)}
style={{  padding: '5px' }}
/>
<input
type="text"
placeholder="Imagen URL"
value={image}
onChange={(e) => setImage(e.target.value)}
style={{ marginRight: '10px', padding: '5px' }}
/>
<button type="submit" style={{ padding: '5px 10px' }}>Agregar</button>
{error && <div style={{ color: 'blue', marginTop: '5px' }}>{error}</div>}
</form>

<div style={{ display: 'flex', gap: '10px' }}>
{list.map(d => (
<DigimonCard key={d.id} digimon={d} onDelete={handleDelete} />
))}
</div>
</div>
);
};

export default	App 