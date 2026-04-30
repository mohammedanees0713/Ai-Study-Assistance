const input = document.getElementById("inputText");
const chatBox = document.getElementById("chat-box");

// Enter key support
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  let text = input.value.trim();
  if (text === "") return;

  let time = new Date().toLocaleTimeString();

  // User message
  let userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = text + " (" + time + ")";
  chatBox.appendChild(userMsg);

  // Bot typing
  let botMsg = document.createElement("div");
  botMsg.className = "message bot";
  botMsg.innerText = "Typing...";
  chatBox.appendChild(botMsg);

  chatBox.scrollTop = chatBox.scrollHeight;

  // Fake AI response
  setTimeout(() => {
    let responses = [
      "That's a great question!",
      "Let me explain that simply.",
      "Here’s what you need to know:",
      "Interesting topic!"
    ];

    let random = responses[Math.floor(Math.random() * responses.length)];
    botMsg.innerText = random + " " + text;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1000);

  input.value = "";
}

// Clear chat
function clearChat() {
  chatBox.innerHTML = "";
}