export async function githubInfoLoader() {
  const response = await fetch("https://api.github.com/users/tripurari-0408");

  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }

  return response.json();
}
