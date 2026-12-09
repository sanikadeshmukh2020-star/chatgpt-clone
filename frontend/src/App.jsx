import './App.css';
import sidebar from "./sidebar.jsx";
import chatwindow from "./chatwindow.jsx";
import {MyContext} from "./MyContext.jsx";
import {useState} from 'react';
import {v1 as uuidv1} from "uuid";

function App(){
  const [prompt,setPrompt] = useState("");
  const [reply,SetReply] = useState(null);
  const [CurrThreadId,setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); 
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
}
const providerValues = {
  prompt,setPrompt,
  reply,setReply,
  CurrThreadId,setCurrThreadId,
  newChat,setNewChat,
  prevChats,setPrevChats,
  allThreads,setAllThreads
};
return (
    <div className="App">
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <Chatwindow />
      </MyContext.Provider>
    </div>
  );


export default App;