import { create } from "zustand";
interface Note {
  text: string;
  color: string;
}

interface NotesState {
  notes: Note[];
  search: string;
  editorContent: string;
  noteColor: string;
  currentNoteIndex: number | null;
  setNotes: (updatedNotes: Note[]) => void;
  setSearch: (searchValue: string) => void;
  setEditorContent: (content: string) => void;
  setNoteColor: (color: string) => void;
  setCurrentNoteIndex: (index: number | null) => void;
  addOrUpdateNote: () => void;
  selectNote: (index: number) => void;
}
const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  search: "",
  editorContent: "",
  noteColor: "#fff",
  currentNoteIndex: null,
  setNotes: (updatedNotes: Note[]) => set({ notes: updatedNotes }),
  setSearch: (searchValue: string) => set({ search: searchValue }),
  setEditorContent: (content: string) => set({ editorContent: content }),
  setNoteColor: (color: string) => set({ noteColor: color }),
  setCurrentNoteIndex: (index: number | null) =>
    set({ currentNoteIndex: index }),
  addOrUpdateNote: () =>
    set((state) => {
      const { editorContent, noteColor, currentNoteIndex, notes } = state;

      if (!editorContent.trim()) return {};

      const updatedNotes = [...notes];
      if (currentNoteIndex !== null) {
        updatedNotes[currentNoteIndex] = {
          text: editorContent,
          color: noteColor,
        };
      } else {
        updatedNotes.push({
          text: editorContent,
          color: noteColor,
        });
      }
      return {
        notes: updatedNotes,
        editorContent: "",
        noteColor: "#ffffff",
        currentNoteIndex: null,
      };
    }),
  selectNote: (index) =>
    set((state) => ({
      currentNoteIndex: index,
      editorContent: state.notes[index].text,
      noteColor: state.notes[index].color,
    })),
}));

export default useNotesStore;
