import { useState, useRef } from "react";

const SIGN_DICTIONARY = {
  hello: {
    emoji: "👋",
    label: "HELLO",
    steps: [
      "Raise your dominant hand near your forehead or temple.",
      "Keep fingers together (or slightly spread) with palm facing outward.",
      "Move your hand gently outward in a small waving motion.",
    ],
  },
  yes: {
    emoji: "✊",
    label: "YES",
    steps: [
      "Form a closed fist with your dominant hand.",
      "Position it at chest/shoulder height, palm facing forward.",
      "Nod your fist up and down twice like a nodding head.",
    ],
  },
  no: {
    emoji: "🤏",
    label: "NO",
    steps: [
      "Extend your index and middle fingers together with your thumb opposite.",
      "Bring the index and middle fingers down to tap the thumb twice.",
      "Keep the motion crisp at shoulder height.",
    ],
  },
  "thank you": {
    emoji: "🙏",
    label: "THANK YOU",
    steps: [
      "Touch your fingertips lightly to your chin or lips.",
      "Keep your hand flat with palm facing inward.",
      "Move your hand forward and slightly downward toward the listener.",
    ],
  },
  sorry: {
    emoji: "🫶",
    label: "SORRY",
    steps: [
      "Make a gentle fist with your dominant hand.",
      "Place it over the center of your chest.",
      "Move your fist in a slow circular motion twice.",
    ],
  },
  please: {
    emoji: "✋",
    label: "PLEASE",
    steps: [
      "Place your flat open palm against the center of your chest.",
      "Keep your fingers together.",
      "Rub gently in a small clockwise circle.",
    ],
  },
  help: {
    emoji: "🤝",
    label: "HELP",
    steps: [
      "Make a thumbs-up fist with your dominant hand.",
      "Rest it on top of your flat, palm-up non-dominant hand.",
      "Lift both hands slightly upward together.",
    ],
  },
  "good morning": {
    emoji: "🌅",
    label: "GOOD MORNING",
    steps: [
      "Start with 'Good': touch chin with flat hand and move forward.",
      "Then 'Morning': tuck your non-dominant hand in the crook of your dominant elbow.",
      "Raise your dominant flat hand upward like the rising sun.",
    ],
  },
};

function TextToSign() {
  const [textInput, setTextInput] = useState("");
  const [signOutput, setSignOutput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);

  const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, " ");

  const translateText = (overrideText) => {
    const raw = typeof overrideText === "string" ? overrideText : textInput;
    const cleaned = raw.trim();
    if (!cleaned) return;
    setVoiceError("");
    setSignOutput(cleaned);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      translateText();
    }
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice recognition is not supported in this browser. Try Chrome or Edge."
      );
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setVoiceError("");
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setTextInput(spokenText);
      translateText(spokenText);
    };

    recognition.onerror = (event) => {
      setVoiceError(`Microphone error: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const reset = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
    setTextInput("");
    setSignOutput("");
    setVoiceError("");
  };

  const matchedKey = signOutput ? normalize(signOutput) : "";
  const matchedSign = matchedKey ? SIGN_DICTIONARY[matchedKey] : null;
  const fingerspellLetters = signOutput
    ? signOutput.toUpperCase().split("").filter((ch) => /[A-Z0-9 ]/.test(ch))
    : [];

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">Voice/Text to Sign</h2>

      <p className="mt-2 text-sm text-slate-400">
        Type a word or phrase, or click Speak to use your microphone.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a word, e.g. Hello, Thank You, Yes"
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
        />

        <button
          onClick={toggleVoiceInput}
          type="button"
          className={`rounded-lg px-5 py-3 font-medium transition ${
            isListening
              ? "animate-pulse bg-red-600 text-white hover:bg-red-500"
              : "bg-emerald-600 text-white hover:bg-emerald-500"
          }`}
        >
          {isListening ? "Listening..." : "Speak"}
        </button>

        <button
          onClick={() => translateText()}
          type="button"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500"
        >
          Find Sign
        </button>
      </div>

      {voiceError && (
        <p className="mt-3 text-sm text-red-400">{voiceError}</p>
      )}

      {/* Quick word chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(SIGN_DICTIONARY).map((word) => (
          <button
            key={word}
            type="button"
            onClick={() => {
              setTextInput(word);
              translateText(word);
            }}
            className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs capitalize text-slate-300 hover:border-blue-500 hover:text-white"
          >
            {word}
          </button>
        ))}
      </div>

      <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-xl bg-slate-800 p-6 text-center">
        {signOutput ? (
          matchedSign ? (
            <>
              <div className="mb-3 text-6xl">{matchedSign.emoji}</div>

              <h3 className="text-2xl font-bold text-blue-400">
                {matchedSign.label}
              </h3>

              <p className="mt-1 text-xs uppercase tracking-wider text-emerald-400">
                ISL Sign Reference Guide
              </p>

              <ol className="mt-4 max-w-md list-decimal space-y-2 pl-5 text-left text-sm text-slate-200">
                {matchedSign.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <p className="text-xs uppercase tracking-wider text-amber-400">
                Fingerspelling Mode
              </p>

              <h3 className="mt-1 text-2xl font-bold text-blue-400">
                {signOutput}
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                No direct sign card yet — spell out each letter:
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {fingerspellLetters.map((char, idx) =>
                  char === " " ? (
                    <div key={idx} className="w-4" />
                  ) : (
                    <div
                      key={idx}
                      className="flex h-12 w-12 items-center justify-center rounded-lg border border-blue-500/40 bg-slate-900 text-lg font-bold text-blue-300"
                    >
                      {char}
                    </div>
                  )
                )}
              </div>
            </>
          )
        ) : (
          <p className="text-slate-400">
            Sign reference will appear here.
          </p>
        )}
      </div>

      <button
        onClick={reset}
        type="button"
        className="mt-5 rounded-lg bg-slate-800 px-5 py-3 hover:bg-slate-700"
      >
        Reset
      </button>
    </section>
  );
}

export default TextToSign;