const API_BASE_URL = "https://govtscheme-backend-hwasand2h6dtcngs.canadacentral-01.azurewebsites.net"; // your backend port

export async function fetchSchemes(userData) {
  // backend exposes POST /recommend
  const response = await fetch(`${API_BASE_URL}/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error ${response.status}: ${text}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
