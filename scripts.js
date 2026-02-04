function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  if(input.value.trim() === "") return;

  // Ajouter le message utilisateur
  const userMsg = document.createElement("div");
  userMsg.textContent = "Vous : " + input.value;
  userMsg.style.marginBottom = "5px";
  userMsg.style.fontWeight = "bold";
  chatBox.appendChild(userMsg);

  // Réponse automatique (simulée)
  const botMsg = document.createElement("div");
  botMsg.textContent = "Nola-IA : Bonjour ! Je suis Nola-IA, je peux vous aider avec vos questions.";
  chatBox.appendChild(botMsg);

  // Scroll vers le bas
  chatBox.scrollTop = chatBox.scrollHeight;

  input.value = "";
}