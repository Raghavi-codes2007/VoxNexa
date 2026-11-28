const $ = (id) => document.getElementById(id);

// Speech-to-text uses the browser's Web Speech API where supported.
const startButton = $("startRecognition");
const stopButton = $("stopRecognition");
const speechStatus = $("speechStatus");
const speechOutput = $("speechOutput");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = true;

  recognition.onstart = () => {
    speechStatus.textContent = "Listening… speak clearly.";
    startButton.disabled = true;
    stopButton.disabled = false;
  };

  recognition.onresult = (event) => {
    let finalText = "";
    let interimText = "";
    for (let i = 0; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalText += transcript + " ";
      else interimText += transcript;
    }
    if (finalText.trim()) {
      speechOutput.value = (speechOutput.value + " " + finalText).trim();
    }
    speechStatus.textContent = interimText ? `Hearing: ${interimText}` : "Speech recognized.";
  };

  recognition.onerror = (event) => {
    speechStatus.textContent = event.error === "not-allowed"
      ? "Microphone permission was denied. Allow microphone access in your browser."
      : `Speech recognition issue: ${event.error}. Please try again.`;
  };

  recognition.onend = () => {
    startButton.disabled = false;
    stopButton.disabled = true;
    if (speechStatus.textContent.startsWith("Listening")) speechStatus.textContent = "Listening stopped.";
  };
  startButton.addEventListener("click", () => {
    try { recognition.start(); }
    catch (_) { speechStatus.textContent = "Already listening. Press Stop before restarting."; }
  });
  stopButton.addEventListener("click", () => recognition.stop());
} else {
  startButton.disabled = true;
  stopButton.disabled = true;
  speechStatus.textContent = "Speech recognition is not supported in this browser. Try a recent version of Chrome or Edge.";
}

$("clearSpeech").addEventListener("click", () => {
  speechOutput.value = "";
  speechStatus.textContent = "Text cleared.";
});

// Text-to-speech uses the browser's Speech Synthesis API.
$("speakText").addEventListener("click", () => {
  const text = $("ttsInput").value.trim();
  if (!text) {
    $("ttsStatus").textContent = "Please enter a message first.";
    return;
  }
  if (!("speechSynthesis" in window)) {
    $("ttsStatus").textContent = "Text-to-speech is not supported in this browser.";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.onstart = () => $("ttsStatus").textContent = "Reading your message aloud…";
  utterance.onend = () => $("ttsStatus").textContent = "Finished reading.";
  utterance.onerror = () => $("ttsStatus").textContent = "Could not read the message. Please try again.";
  window.speechSynthesis.speak(utterance);
});
$("stopSpeech").addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  $("ttsStatus").textContent = "Voice stopped.";
});

$("toggleLargeText").addEventListener("click", (event) => {
  const enabled = document.body.classList.toggle("large-text");
  event.currentTarget.textContent = enabled ? "Turn off" : "Turn on";
  event.currentTarget.setAttribute("aria-pressed", String(enabled));
});
$("toggleContrast").addEventListener("click", (event) => {
  const enabled = document.body.classList.toggle("high-contrast");
  event.currentTarget.textContent = enabled ? "Turn off" : "Turn on";
  event.currentTarget.setAttribute("aria-pressed", String(enabled));
});

$("speakHelp").addEventListener("click", () => {
  const text = $("helpMessage").value.trim();
  if (!text) {
    $("helpStatus").textContent = "Please enter a message first.";
    return;
  }
  if (!("speechSynthesis" in window)) {
    $("helpStatus").textContent = "Text-to-speech is not supported in this browser.";
    return;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  $("helpStatus").textContent = "Reading your message aloud.";
});
$("copyHelp").addEventListener("click", async () => {
  const text = $("helpMessage").value;
  try {
    await navigator.clipboard.writeText(text);
    $("helpStatus").textContent = "Message copied.";
  } catch (_) {
    $("helpMessage").select();
    const copied = document.execCommand("copy");
    $("helpStatus").textContent = copied ? "Message copied." : "Please select and copy the message manually.";
  }
});
