function welcomeVoice() {
  const message = new SpeechSynthesisUtterance(
    "Welcome aboard Suzuki Airlines. Your journey is ready!"
  );

  message.lang = "en-US";
  message.rate = 0.9;

  speechSynthesis.speak(message);
}
