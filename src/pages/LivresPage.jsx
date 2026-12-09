import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getBooks } from "../api.js";
import "../App.css";

function LivresPage() {
  const [state, setState] = useState({
    status: "loading",
    books: [],
    error: "",
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getBooks()
      .then((books) => {
        if (!cancelled) {
          setState({ status: "success", books, error: "" });
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setState({
            status: "error",
            books: [],
            error: requestError.message,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function retry() {
    setState((current) => ({ ...current, status: "loading", error: "" }));
    setReloadKey((key) => key + 1);
  }

  return (
    <main>
      <header>
        <p>Ma collection</p>
        <h1>Mini bibliothèque</h1>
        <p>Découvrez les livres disponibles dans notre collection.</p>
      </header>

      <section aria-labelledby="livres-titre">
        <h2 id="livres-titre">Nos livres</h2>

        {state.status === "loading" && (
          <p role="status">Chargement des livres…</p>
        )}

        {state.status === "error" && (
          <div role="alert">
            <p>{state.error}</p>
            <button onClick={retry}>Réessayer</button>
          </div>
        )}

        {state.status === "success" && (
          <ul>
            {state.books.map((book) => (
              <li key={book.id}>
                <h3>
                  <Link to={`/books/${book.id}`}>{book.title}</Link>
                </h3>
                <p>{book.author}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default LivresPage;
