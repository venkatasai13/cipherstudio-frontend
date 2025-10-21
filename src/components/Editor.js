import React, { useState, useEffect } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { saveProject, loadProject } from "../api";

export default function Editor({ projectId }) {
  const [project, setProject] = useState({
    projectId,
    name: "",
    files: { "index.js": "// Start coding..." },
  });

  // Load project from backend
  useEffect(() => {
    async function fetchProject() {
      try {
        const res = await loadProject(projectId);
        setProject(res.data);
      } catch (err) {
        console.log("New project or error:", err.response?.data || err);
      }
    }
    fetchProject();
  }, [projectId]);

  // Save project to backend
  const handleSave = async () => {
    try {
      const res = await saveProject(project);
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Failed to save project");
    }
  };

  return (
    <div>
      <h2>{project.name || "Untitled Project"}</h2>
      <button onClick={handleSave}>Save Project</button>
      <Sandpack
        template="react"
        customSetup={{
          files: project.files,
          dependencies: {},
        }}
        options={{
          editorHeight: 500,
          showLineNumbers: true,
          showTabs: true,
        }}
        onChange={(files) => setProject({ ...project, files })}
      />
    </div>
  );
}
