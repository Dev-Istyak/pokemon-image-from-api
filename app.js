 async function fetchData(){
    try{
        const pokename=document.getElementById("pokeeame").value.toLowerCase();
        const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${pokename}`);
        if(!response.ok){
            throw new Error("Can not fetch data from server!")
        }
        const data=await response.json();
        const pokemonsprite=data.sprites.front_default;
        const imgelement=document.getElementById("pokemonspring");
        imgelement.src=pokemonsprite;
        imgelement.style.display="block"

    }
    catch(error){
        console.error(error);
    }
 }