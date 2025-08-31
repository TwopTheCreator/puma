import { useState } from "react";

export default function LyricsEditor() {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your lyrics here..."
        rows={10}
        cols={50}
      />
      <button onClick={() => console.log(text)}>Save</button>
    </div>
  );
}
