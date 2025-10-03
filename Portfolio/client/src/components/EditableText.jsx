import React from 'react';

export default function EditableText({ value, onSave, label, multiline=false, disabled=false }) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(value || '');

  React.useEffect(() => setDraft(value || ''), [value]);

  if (!onSave) return <p>{value}</p>;

  return (
    <div>
      {!editing ? (
        <div>
          <p>{value}</p>
          <button disabled={disabled} onClick={() => setEditing(true)} aria-label={`Edit ${label}`}>Edit</button>
        </div>
      ) : (
        <div>
          {multiline ? (
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={6} />
          ) : (
            <input value={draft} onChange={(e) => setDraft(e.target.value)} />
          )}
          <div style={{ display: 'flex', gap: '.5rem', marginTop: '.5rem' }}>
            <button onClick={() => { onSave(draft); setEditing(false); }}>Save</button>
            <button onClick={() => { setDraft(value || ''); setEditing(false); }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
