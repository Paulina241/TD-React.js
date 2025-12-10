import { useState, useEffect } from "react";
import superHeroesData from './SuperHeros.json';  // Import du fichier JSON

export default function App() {
  const [compteur, setCompteur] = useState<number>(0);
  const [search, setSearch] = useState<string>('');  

  //  useEffect pour mettre à jour le titre du document
  useEffect(() => {
    document.title = `Compteur: ${compteur}`;
  }, [compteur]);

  // Filtrage des super-héros selon la recherche
  const filteredHeroes = superHeroesData.filter(hero => 
    hero.name.toLowerCase().includes(search.toLowerCase()) 
  );

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Compteur React</h1>
      <p>Valeur actuelle : {compteur}</p>

      <button
        onClick={() => setCompteur(compteur + 1)}
        style={{
          marginRight: "10px",
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        +1
      </button>

      <button
        onClick={() => setCompteur(0)}
        style={{
          padding: "10px 20px",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Réinitialiser
      </button>

      <h2>Il y a {filteredHeroes.length} super-héros dans la base.</h2>

      {/* Champ de recherche */}
      <input
        type="text"
        placeholder="Rechercher un super-héros"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          marginTop: "20px",
          width: "50%",
          fontSize: "16px",
        }}
      />

      {/* Affichage dynamique des super-héros */}
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {filteredHeroes.map((hero) => (
          <li key={hero.id} style={{ margin: "10px", fontSize: "18px" }}>
            {hero.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
