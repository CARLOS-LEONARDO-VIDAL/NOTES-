const Note = ({note, cambiarImportancia}) =>{ 
    const label = note.important 
    ? 'Cambiar a no importante' : 'cambiar a importante'
    return (
<li className="note">
    {note.content}
<button onClick={cambiarImportancia}>{label}</button>
</li>
    )
}

export default Note