import type { useVisitorProgress } from '@/hooks/use-visitor-progress';

export type NoteEditorProps = Pick<
  ReturnType<typeof useVisitorProgress>,
  'note' | 'setNote' | 'saveStatus' | 'setSaveStatus' | 'saveNote'
>;

export function NoteEditor({
  note,
  setNote,
  saveStatus,
  setSaveStatus,
  saveNote,
}: NoteEditorProps) {
  return (
    <div className="note-box">
      <label htmlFor="note">Leave a note for your future lost self</label>
      <textarea
        id="note"
        maxLength={180}
        value={note}
        placeholder="You found your way last time. You will again."
        onChange={(event) => {
          setNote(event.target.value);
          setSaveStatus('Only saved in this browser.');
        }}
      />
      <button onClick={saveNote}>Keep this note</button>
      <span role="status">{saveStatus}</span>
    </div>
  );
}
