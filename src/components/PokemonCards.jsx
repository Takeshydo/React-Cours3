import { useState } from 'react';

export default function PokemonCards({ pokemon }) {
    const [description, setDescription] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const id = pokemon.url.split('/').filter(Boolean).pop();

    const toggleDetails = async () => {
        if (isOpen) {
            setIsOpen(false);
            return;
        }

        if (!description) {
            setLoading(true);
            try {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
                const data = await res.json();
                const entry = data.flavor_text_entries.find(e => e.language.name === 'fr') ||
                    data.flavor_text_entries.find(e => e.language.name === 'en');
                setDescription(entry ? entry.flavor_text.replace(/[\f\n\r]/gm, ' ') : 'Description non trouvée.');
            } catch (err) {
                setDescription('Erreur de chargement.');
            } finally {
                setLoading(false);
            }
        }
        setIsOpen(true);
    };

    return (
        <div className={`pokemon-card ${isOpen ? 'active' : ''}`} onClick={toggleDetails}>
            <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemon.name}
            />
            <span className="pokemon-id">#{id}</span>
            <h3 className="pokemon-name">{pokemon.name}</h3>

            {isOpen && (
                <div className="pokemon-description">
                    {loading ? <span>Chargement...</span> : <p>{description}</p>}
                </div>
            )}
        </div>
    );
}