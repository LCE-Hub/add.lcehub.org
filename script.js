const addButton = document.getElementById("add");
const title = document.getElementById("title");
const instanceIcon = document.getElementById("instance-icon");
const downloadText = document.getElementById("download-text");
const developerLink = document.getElementById("developer-link");
const developerName = document.getElementById("developer-name");
const sourceLink = document.getElementById("source-link");
const org = location.search
  .replace(/^\?/, "")
  .split("&")[0]
  .split("=")[0]
  .trim();
async function load() {
  if (!org) {
    title.textContent = "Add to Emerald Launcher?";
    return;
  }

  const res = await fetch(
    `https://raw.githubusercontent.com/${encodeURIComponent(org)}/.github/refs/heads/main/add.lcehub.org.json`,
  );
  if (!res.ok) {
    title.textContent = "Could not load project";
    return;
  }

  const data = await res.json();
  document.title = `Add ${data.name}`;
  title.textContent = `Add ${data.name} to Emerald Launcher?`;
  instanceIcon.src = data.icon;
  instanceIcon.alt = data.name;
  downloadText.textContent = String(data.download).replace(/^https?:\/\//, "");
  developerName.textContent = data.developer;
  developerLink.href = `https://github.com/${data.developer}`;
  sourceLink.href = data.sourcecode;
  addButton.addEventListener("click", () => {
    const url = `emerald://versions/add?id=${encodeURIComponent(data.id)}&name=${encodeURIComponent(data.name)}&url=${encodeURIComponent(data.download)}`;
    window.location.href = url;
  });
}

load().catch(() => {
  title.textContent = "Could not load project";
});
