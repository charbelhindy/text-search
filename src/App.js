import React, { useState } from "react";
import articles from "./articles";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  // Function to highlight matched text
  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;

    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} style={{ backgroundColor: "yellow", fontWeight: "bold" }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  // Filtered results
  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Search</h1>
      <input
        type="text"
        placeholder="Search articles..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <p>{filteredArticles.length} posts were found.</p>

      <div className="results">
        {filteredArticles.map((article) => (
          <div key={article.id} className="article">
            <h2>{highlightText(article.title, searchTerm)}</h2>
            <p className="date">{article.date}</p>
            <p>{highlightText(article.content, searchTerm)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
