import React, { useState } from "react";
import Editor from "Editor";

export default function ProjectDashboard() {
  const [currentProjectId, setCurrentProjectId] = useState("abc123");

  return (
    <div>
      <input
        placeholder="Enter Project ID"
        value={currentProjectId}
        onChange={(e) => setCurrentProjectId(e.target.value)}
      />
      <Editor projectId={currentProjectId} />
    </div>
  );
}
