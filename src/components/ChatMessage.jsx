// import ChatbotIcon from "./ChatbotIcon";

// const ChatMessage = ({ chat }) => {
//     return (
//         !chat.hideInChat && (
//             <div className={`message ${chat.role === "model" ? 'bot' : 'user'}-message ${chat.isError ? "error" : ""}`}>
//                 {chat.role === "model" && <ChatbotIcon />}
//                 <p className="message-text">
//                     {chat.text}
//                 </p>
//             </div>
//         )
//     );
// };

// export default ChatMessage;

import ChatbotIcon from "./ChatbotIcon";

const ChatMessage = ({ chat }) => {
    if (chat.hideInChat) return null;

    const isBot = chat.role === "model";
    const messageClass = `message ${isBot ? "bot" : "user"}-message${chat.isError ? " error" : ""}`;

    return (
        <div className={messageClass}>
            {isBot && <ChatbotIcon />}
            <p className="message-text">{chat.text}</p>
        </div>
    );
};

export default ChatMessage;
