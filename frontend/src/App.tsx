// Main React application component. We will write this together.
import { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import ChatPage from "./pages/ChatPage";

function App() {
  const [chatKey, setChatKey] = useState(0);

  function handleNewChat() {
    setChatKey((previousKey) => previousKey + 1);
  }

  return (
    <div className="app">
      <Sidebar onNewChat={handleNewChat} />
      <ChatPage key={chatKey} />
    </div>
  );
}

export default App;