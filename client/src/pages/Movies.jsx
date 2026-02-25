import React, { useState } from "react";

// Extended movie data
const moviesData = [
  {
    id: 1,
    title: "Kantara: A Legend Chapter-1",
    genre: "Action, Thriller",
    rating: "8.4",
    poster: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4zLzEwICAzNDJLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00377351-meuxbybksb-portrait.jpg",
  },
  {
    id: 2,
    title: "Jolly LLB 3",
    genre: "Comedy, Drama",
    rating: "8.8",
    poster: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4yLzEwICA2NS4xSysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00450799-uprjscxell-portrait.jpg",
  },
  {
    id: 3,
    title: "Laalo - Krishna Sada Sahaayate",
    genre: "Drama (Gujrati)",
    rating: "8.6",
    poster: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC42LzEwICBFYXJseSBSYXRpbmdz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00459408-jlwkewdzwa-portrait.jpg",
  },
  {
    id: 4,
    title: "Bachu Ni Benpani",
    genre: "Drama (Gujrati)",
    rating: "8.6",
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/bachu-ni-benpani-et00450272-1755604740.jpg",
  },
  {
    id: 5,
    title: "Sunny Sanskari Ki Tulsi Kumari",
    genre: "Comedy, Romantic",
    rating: "7.5",
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/sunny-sanskari-ki-tulsi-kumari-et00388406-1759906451.jpg",
  },
  {
    id: 6,
    title: "Ajey: The Untold Story of a Yogi",
    genre: "Biography, Drama",
    rating: "9.5",
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/ajey-the-untold-story-of-a-yogi-et00450678-1750493072.jpg",
  },
  {
    id: 7,
    title: "Controll",
    genre: "Action, Thriller",
    rating: "9.0",
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/controll-et00465670-1759743195.jpg",
  },
  {
    id: 8,
    title: "Saira Khan Case",
    genre: "Crime, Drama",
    rating: "7.9",
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/saira-khan-case-et00464297-1759755147.jpg",
  },
];

export default function Movies() {
  const [search, setSearch] = useState("");

  const filteredMovies = moviesData.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#ede7f6", minHeight: "100vh" }}>
      {/* Hero Banner */}
      <div
        style={{
          position: "relative",
          height: "300px",
          backgroundImage: "url('https://images.pexels.com/photos/956981/milky-way-starry-sky-night-sky-star-956981.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            textAlign: "center",
            padding: "1rem",
          }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>
            Book Your Movie Tickets
          </h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "600px", marginTop: "0.5rem" }}>
            Find the latest movies, shows, and book your seats instantly.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div
        style={{
          maxWidth: "900px",
          margin: "4rem auto",
          background: "#fff",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          flexWrap: "wrap",
          position: "relative",
          top: "-50px", // small overlap for design
        }}
      >
        <input
          type="text"
          placeholder="Search Movies"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.8rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            flex: "1 1 200px",
          }}
        />
        <button
          style={{
            background: "#ff3d00",
            color: "#fff",
            padding: "0.8rem 1.5rem",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {/* Movie Cards */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "2rem auto 4rem auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filteredMovies.length === 0 && (
          <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#555" }}>
            No movies found.
          </p>
        )}

        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={movie.poster}
              alt={movie.title}
              style={{ width: "100%", height: "300px", objectFit: "cover" }}
            />
            <div
              style={{
                padding: "1rem",
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#ff3d00" }}>
                  {movie.title}
                </h3>
                <p style={{ margin: "0 0 0.3rem 0", color: "#555", fontSize: "0.9rem" }}>
                  {movie.genre}
                </p>
                <p style={{ margin: 0, color: "#777", fontSize: "0.85rem" }}>
                  Rating: {movie.rating} ⭐
                </p>
              </div>
              <button
                style={{
                  marginTop: "0.8rem",
                  background: "#ff3d00",
                  color: "#fff",
                  padding: "0.6rem",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
