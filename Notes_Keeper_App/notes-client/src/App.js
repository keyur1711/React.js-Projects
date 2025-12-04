// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from 'react'
import axios from "axios";

function App() {

  const [notes,setNotes]=useState([]);
  const [note,setNote] = useState({title:"",content:""});

  useEffect(()=>{
    fetchNotes();
  },[]);

  const fetchNotes = async()=>{
    const res = await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
  }

  const addNotes = async()=>{
    await axios.post("http://localhost:5000/notes",note);
    setNote({title:"",content:""});
    fetchNotes();
  };
  const deleteNote = async(id)=>{
    await axios.delete(`http://localhost:5000/notes/${id}`)
    fetchNotes();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Notes Keeper</h2>

      <input
        type="text"
        placeholder="title"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Content"
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
      />

      <button onClick={addNotes}>Add</button>

      <ul>
        {notes.map((n) => (
          <li key={n._id}>
            <b>{n.title}:</b>
            {n.content}
            <button onClick={() => deleteNote(n._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
