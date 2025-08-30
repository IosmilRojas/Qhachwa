const API_URL = "http://localhost:8000";

export async function clasificarPapa(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/clasificar`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function listarPapas() {
  const res = await fetch(`${API_URL}/papas`);
  return res.json();
}