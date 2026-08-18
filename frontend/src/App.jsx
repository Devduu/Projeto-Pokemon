import { useState,useEffect } from "react"
import PokemonCard from './components/PokemonCard'
import axios from 'axios'

const API_URL = 'http://localhost:5001/api/pokemon';

function App() {

  // HOOK - usestate
  const [pokemon,setPokemon]=useState(null);
  const [search,setSearch]=useState("pikachu");
  const [error,setError]=useState(null);
  const [loading,setLoading]=useState(false);

  //Função pegar objeto do pokemon

  const fetchPokemon= async (nameOrId)=>{
    if(!nameOrId) return;

    setLoading(true);
    setError(null);
    setPokemon(null);

    try{
      const response = await axios.get(`${API_URL}/${nameOrId}`);
      setPokemon(response.data);
    }catch(error){
      if(error.response && error.response.status === 404){
      setError(`Pokemon ${nameOrId} não existe na Pokedéx`)
      }else{
        setError("errro ao conectar ao servidor")
      }
    }
      finally{
        setLoading(false)
      }
  };


  //busca inicial(primeiro carregamento automatico)
  useEffect(()=>{
    fetchPokemon(search);
  },[])

      const handleSearch=(e)=>{
    e.preventDefault();
    fetchPokemon(search);
  }

  return (
     <div className="min-h-screen bg-gray-300 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
          Visualizar Card Pokédex 
        </h1>

        {/* Formulário de Busca */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto mb-10 flex space-x-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
            placeholder="Nome ou ID do Pokémon (ex: charizard)"
            className="flex-1 p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-150 font-semibold"
          >
            Buscar
          </button>
        </form>

        {/* Carregamento e Card */}
        {loading && (
          <div className="text-center mt-10 text-xl text-gray-600">
            Carregando dados...
          </div>
        )}
        
        {!loading && <PokemonCard pokemon={pokemon} error={error} />}

      </div>
      <footer className="flex justify-center mt-4 text-sm">
        <p>&copy; -2025 Api pokemon</p>
      </footer>
    </div>
  )
}

export default App
