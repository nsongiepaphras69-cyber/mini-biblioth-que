const URL_API = "http://localhost:3000/books";

export async function getBooks() {
  const response = await fetch(URL_API);

  if (!response.ok) {
    throw new Error("Impossible de charger les livres.");
  }

  return response.json();
}
export async function getBookById(id) {
  const response = await fetch(`${URL_API}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Impossible de charger ce livre.");
  }

  return response.json();
}
export async function createBook(book) {
  const response = await fetch(URL_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error("Impossible d’enregistrer le livre.");
  }

  return response.json();
}
