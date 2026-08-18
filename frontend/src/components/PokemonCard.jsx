
const PokemonCard = ({pokemon,error}) => {

    if(error){
        return(
            <div className="max-w-sm mx-auto mt-10 p-6 bg-red-50 rounded-xl shadow-lg border-4 border-red-300 text-center">
                <h2 className="text-2xl font-extrabold text-red-700 mb-2">Erro</h2>
                <p className="text-red-800">{error}</p>
            </div>
        )
    }
//verifica se a variavel pokemon estiver vazia, nula ou indefinida
    if(!pokemon){
        return null;
    }

    //define a cor de fundo como base
    const bgColor='bg-gray-100';


  return (
   <div className={`max-w-sm mx-auto mt-10 p-6 ${bgColor} rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-[1.02] border-4 border-gray-600`}>
            {/* Cabeçalho e Imagem */}
            <div className="text-center">

                <span className="text-gray-500 font-semibold text-sm">#{String(pokemon.id).padStart(3, '0')}</span>
                <h1 className="text-3xl font-extrabold capitalize text-gray-800 mb-4">{pokemon.name}</h1>
                <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    className="w-40 h-40 object-contain mx-auto mb-4 drop-shadow-lg"
                />
            </div>

            {/* Tipos */}
            <div className="flex justify-center space-x-2 mb-4">
                {pokemon.type.map(type => (
                    <span
                        key={type}
                        className="capitalize px-3 py-1 text-sm font-semibold rounded-full text-gray-800 shadow-md bg-gray-200">                  
                        {type}
                    </span>
                ))}
            </div>

            {/* Descrição */}
            <p className="text-gray-700 text-center text-sm italic mb-5 border-t pt-3 mt-3">
                {pokemon.description}
            </p>

            {/* Detalhes e Habilidades */}
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded-lg shadow-inner">
                    <p className="font-bold text-gray-600">Altura:</p>
                    <p className="text-gray-800">{pokemon.height} m</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-inner">
                    <p className="font-bold text-gray-600">Peso:</p>
                    <p className="text-gray-800">{pokemon.weight} kg</p>
                </div>
            </div>
            
            <div className="mt-4 bg-white p-3 rounded-lg shadow-inner">
                <p className="font-bold text-gray-600 mb-1">Habilidades:</p>
                <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map(ability => (
                        <span key={ability} className="text-xs capitalize bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {ability}
                        </span>
                    ))}
                </div>
            </div>

        </div>
  )
}

export default PokemonCard