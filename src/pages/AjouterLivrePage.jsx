import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { createBook } from "../api.js";

function AjouterLivrePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Le titre est obligatoire.";
    if (!form.author.trim()) newErrors.author = "L’auteur est obligatoire.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      await createBook({
        title: form.title.trim(),
        author: form.author.trim(),
        description: form.description.trim(),
      });
      navigate("/");
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h2>Ajouter un livre</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Titre</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {errors.title && <p id="title-error">{errors.title}</p>}

        <label htmlFor="author">Auteur</label>
        <input
          id="author"
          name="author"
          value={form.author}
          onChange={handleChange}
          aria-invalid={Boolean(errors.author)}
          aria-describedby={errors.author ? "author-error" : undefined}
        />
        {errors.author && <p id="author-error">{errors.author}</p>}

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        {submitError && <p role="alert">{submitError}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Enregistrement…" : "Enregistrer le livre"}
        </button>
      </form>

      <p>
        <Link to="/">Annuler</Link>
      </p>
    </main>
  );
}

export default AjouterLivrePage;
