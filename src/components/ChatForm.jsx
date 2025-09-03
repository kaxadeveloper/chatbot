import { useRef } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    // Step 1: Add user's message
    const updatedHistory = [
      ...chatHistory,
      { role: "user", text: userMessage },
    ];

    // Step 2: Add "Thinking..." placeholder
    setChatHistory([
      ...updatedHistory,
      { role: "model", text: "Thinking..." },
    ]);

    // Step 3: Generate bot response (with context)
    await generateBotResponse([
      ...updatedHistory,
      {
        role: "user",
        text: `Using the details provided above, please address this query: ${userMessage}`,
      },
    ]);
  };

  return (
    <form className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Message..."
        className="message-input"
        required
      />
      <button type="submit" className="material-symbols-rounded">
        arrow_upward
      </button>
    </form>
  );
};

export default ChatForm;
