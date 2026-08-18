const express = require("express");
const axios =require("axios");
const cors = require("cors");

const app=express();
const Port =5001;
const API_URL = "https://pokeapi.co/api/v2";

app.use(cors());
app.use(express.json());

//Rota para buscar um pokemon pelo nome ou id
app.get("/api/pokemon/:nameOrId",async(req,res)=>{
    //desestruturação para pegar o id ou nome
    const {nameOrId} =req.params;

    //converção para miniscula, caso seja um nome
    const idenficarPokemon = nameOrId.toLowerCase();

    try{
        //buscar dados do pokemon
        const response =await axios.get(`${API_URL}/pokemon/${idenficarPokemon}`);
        const pokemonData = response.data;

        //buscar informações da descricão das especies do pokemon

        const especiePokemon = await axios.get(pokemonData.species.url)
        const especieData = especiePokemon.data;

          // Montar um objeto com as informações relevantes
        const cardData = {
            id: pokemonData.id,
            name: pokemonData.name,
            image: pokemonData.sprites.other['official-artwork'].front_default,
            type: pokemonData.types.map(t => t.type.name),
            abilities: pokemonData.abilities.map(a => a.ability.name),
            height: pokemonData.height / 10, // Converter de decímetros para metros
            weight: pokemonData.weight / 10, // Converter de hectogramas para quilogramas
            description: especieData.flavor_text_entries.find(
                (entry) => entry.language.name === 'en'
            )?.flavor_text.replace(/[\n\f]/g, ' ') || 'descricação não avaliada.', // flavor_text É a descrição de um Pokémon extraída da PokeAPI. Muitas vezes, essas strings contêm quebras de linha (\n) ou quebras de página
        };
        res.json(cardData);

    }catch(error){
        if(error.response && error.response.status === 404){
            return res.status(404).json({message:"pokemon não encontrado"});
        }
        return res.status(500).json({message:"erro ao conectar ao servidor"});
    }

})

//executando o servidor
app.listen(Port,()=>{
    console.log(`Servidor rodando em http://localhost:${Port}`);
})