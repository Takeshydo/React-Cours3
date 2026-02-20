import { useState, useEffect } from 'react';
import PokemonCard from './components/PokemonCards.jsx';
import './App.css';

function App() {
    const [types, setTypes] = useState([]);
    const [pokemonList, setPokemonList] = useState([]);
    const [selectedType, setSelectedType] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/type')
            .then(res => res.json())
            .then(data => {
                const filteredTypes = data.results.filter(t => t.name !== 'stellar' && t.name !== 'unknown');
                setTypes(filteredTypes);
            });
    }, []);

    const fetchPokemonByType = async (typeName) => {
        setLoading(true);
        setSelectedType(typeName);

        try {
            const response = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`);
            const data = await response.json();

            const gen1Only = data.pokemon
                .map(p => p.pokemon)
                .filter(p => {
                    const id = p.url.split('/').filter(Boolean).pop();
                    return parseInt(id) <= 151;
                });

            setPokemonList(gen1Only);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pokedex-app">
            <header>
                <h1>Pokédex G1</h1>
                <div className="types-grid">
                    {types.map(type => (
                        <button
                            key={type.name}
                            onClick={() => fetchPokemonByType(type.name)}
                            className={`type-btn ${type.name} ${selectedType === type.name ? 'active' : ''}`}
                        >
                            {type.name}
                        </button>
                    ))}
                </div>
            </header>

            <main>
                {selectedType && <h2 className="current-type">Type : {selectedType}</h2>}

                <div className="pokemon-results">
                    {loading ? (
                        <div className="loader">Chargement...</div>
                    ) : (
                        pokemonList.map(p => <PokemonCard key={p.name} pokemon={p} />)
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;