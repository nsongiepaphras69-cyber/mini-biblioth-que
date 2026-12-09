import LivreDetailPage from "./pages/LivreDetailPage.jsx";
import { NavLink, Route, Routes } from "react-router";
import LivresPage from "./pages/LivresPage.jsx";
import "./App.css";
import AjouterLivrePage from "./pages/AjouterLivrePage.jsx";

function ContactPage() {
  return (
    <main>
      <h2>Contact</h2>
      <p>Bienvenue sur la page de contact de la Mini bibliothèque.</p>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main>
      <h2>Page introuvable</h2>
      <p>L’adresse demandée ne correspond à aucune page.</p>
    </main>
  );
}

function App() {
  return (
    <>
      <header>
        <h1>Mini bibliothèque</h1>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end>
            Livres
          </NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/books/new">Ajouter un livre</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<LivresPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/books/new" element={<AjouterLivrePage />} />
        <Route path="/books/:id" element={<LivreDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
