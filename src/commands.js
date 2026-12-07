import { loadNotes, saveNotes } from "./store.js"

export async function add(text) {
    if(!text) throw new Error('Usage:add <text>')
    
        const notes=await loadNotes()
        const id=notes.length ? notes.at(-1).id+1:1
        notes.push({id,text})
        await saveNotes(notes)
        console.log(`Added #${id}: ${text}`);
        
}

export async function list() {
    const notes=await loadNotes()
    for (const n of notes) 
        console.log(`#${n.id}  ${n.text}`);
}


export async function search(word) {
    if (!word) throw new Error('Usage: search <word>');
  
    const notes = await loadNotes();
    const query = word.toLowerCase();
    const found = notes.filter((n) => n.text.toLowerCase().includes(query));
  
    if (found.length === 0) {
      console.log(`No notes match "${word}"`);
      return;
    }
  
    for (const n of found) console.log(`id:${n.id}  ${n.text}`);
  }

  export async function remove(idArg) {
    const id = Number(idArg);
    if (!Number.isInteger(id)) throw new Error('Usage: remove <id>');
  
    const notes = await loadNotes();
    const index = notes.findIndex((n) => n.id === id);
  
    if (index === -1) throw new Error(`Note #${id} not found`);
  
    const [removed] = notes.splice(index, 1);
    await saveNotes(notes);
  
    console.log(`Removed #${id}: ${removed.text}`);
  }