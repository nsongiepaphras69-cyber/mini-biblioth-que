import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getBookById } from "../api.js";

function LivreDetailPage() {
  const { id } = useParams();
  const [result, setResult] = useState({
    id: null,
    status: "loading",
    book: null,
    error: "",
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getBookById(id)
      .then((book) => {
        if (!cancelled) {
          setResult({
            id,
            status: book ? "success" : "not-found",
            book,
            error: "",
          });
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setResult({
            id,
            status: "error",
            book: null,
            error: requestError.message,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, reloadKey]);

  const loading = result.id !== id || result.status === "loading";

  function retry() {
    setResult({ id, status: "loading", book: null, error: "" });
    setReloadKey((key) => key + 1);
  }

  if (loading) {
    return (
      <main>
        <p role="status">Chargement du livre…</p>
      </main>
    );
  }

  if (result.status === "error") {
    return (
      <main>
        <p role="alert">{result.error}</p>
        <button onClick={retry}>Réessayer</button>
      </main>
    );
  }

  if (result.status === "not-found") {
    return (
      <main>
        <h2>Livre introuvable</h2>
        <Link to="/">Retour aux livres</Link>
      </main>
    );
  }

  return (
    <main>
      <Link to="/">← Retour aux livres</Link>
      <article>
        <h2>{result.book.title}</h2>
        <p>Par {result.book.author}</p>
        <p>{result.book.description}</p>
      </article>
    </main>
  );
}

export default LivreDetailPage;
