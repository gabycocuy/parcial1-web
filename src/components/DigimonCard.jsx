export const DigimonCard = ({ digimon, onDelete }) => {
return (
<div style={{
border: '1px solid #ccc',
borderRadius: '8px',
padding: '10px',
width: '180px',
textAlign: 'center'
}}>
<img
src={digimon.image}
alt={digimon.name}
style={{ width: '100%', borderRadius: '8px' }}
/>
<h3>{digimon.name}</h3>
{digimon.source && <span style={{
display: 'inline-block',
padding: '2px 6px',
backgroundColor: digimon.source === 'API' ? '#a0d8f1' : '#f1a0a0',
borderRadius: '4px',
fontSize: '12px',
marginBottom: '5px'
}}>{digimon.source}</span>}
<br/>
<button onClick={() => onDelete(digimon.id)} style={{
marginTop: '5px',
padding: '5px 10px',
borderRadius: '4px',
cursor: 'pointer'
}}>Eliminar</button>
</div>
);
};
