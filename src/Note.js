import React, { useMemo, useState } from 'react'
import './Note.css'

export default function Note() {
    const [notes, setNotes] = useState([])
    const [newnotes, setNewnotes] = useState("")

    const addnotes = () => {
        if (newnotes.trim() === "") return;
        setNotes([...notes, { id: notes.length + 1, title: newnotes }])
        setNewnotes("")
    }

    // استفاده درست از useMemo
    const fliternotes = useMemo(() => {
        return notes.filter(n => n.title.toLowerCase().includes("eli"))
    }, [notes])

    return (
        <div className="note-container">
            <h2>My Notes</h2>
            <div className="input-section">
                <input 
                    type="text" 
                    value={newnotes}
                    placeholder="Write a note..."
                    onChange={(e) => setNewnotes(e.target.value)} 
                />
                <button onClick={addnotes}>ADD NOTE</button>
            </div>
            <hr />
            <ul className="notes-list">
                {notes.map(note => (
                    <li key={note.id} className="note-item">{note.title}</li>
                ))}
            </ul>

            <h2>Special Notes</h2>
            <ul className="notes-list">
                {fliternotes.map(item => (
                    <li key={item.id} className="note-item">{item.title}</li>
                ))}
            </ul>
        </div>
    )
}
