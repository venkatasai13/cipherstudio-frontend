import React, { useState } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

function App() {
  const [files, setFiles] = useState({
    "/index.js": { code: "console.log('Hello CipherStudio');" },
  });
  const [activeFile, setActiveFile] = useState("/index.js");
  const [projectId, setProjectId] = useState("");
  const [theme, setTheme] = useState("light"); // light or dark

  const addFile = () => {
    const filename = prompt("Enter file name (e.g., app.js):");
    if (filename && !files[`/${filename}`]) {
      setFiles({ ...files, [`/${filename}`]: { code: "" } });
      setActiveFile(`/${filename}`);
    }
  };

  const deleteFile = (filename) => {
    if (Object.keys(files).length === 1) {
      alert("Cannot delete last file!");
      return;
    }
    const updated = { ...files };
    delete updated[filename];
    setFiles(updated);
    setActiveFile(Object.keys(updated)[0]);
  };

  const renameFile = (oldName) => {
    const newName = prompt("Enter new file name:", oldName.replace("/", ""));
    if (!newName || files[`/${newName}`]) {
      alert("Invalid or existing file name");
      return;
    }
    const updated = { ...files };
    updated[`/${newName}`] = updated[oldName];
    delete updated[oldName];
    setFiles(updated);
    setActiveFile(`/${newName}`);
  };

  // ✅ FIXED: Added closing brace here
  const saveProject = async () => {
    if (!projectId) {
      alert("Enter project ID!");
      return;
    }

    const response = await fetch(`https://cipherstudio-backend-el80.onrender.com/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, name: projectId, files }),
    });

    if (response.ok) {
      alert("✅ Project saved successfully!");
    } else {
      alert("❌ Failed to save project!");
    }
  };

  const loadProject = async () => {
    if (!projectId) {
      alert("Enter project ID!");
      return;
    }

    const response = await fetch(`https://cipherstudio-backend-el80.onrender.com/projects/${projectId}`);
    if (response.status === 404) {
      alert("Project not found!");
      return;
    }

    const data = await response.json();
    setFiles(data.files);
    setActiveFile(Object.keys(data.files)[0]);
  };

  const updateCode = (newCode) => {
    setFiles({ ...files, [activeFile]: { code: newCode } });
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div
        style={{
          width: "250px",
          borderRight: theme === "dark" ? "1px solid #444" : "1px solid gray",
          backgroundColor: theme === "dark" ? "#1e1e1e" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
          padding: "10px",
          boxSizing: "border-box",
        }}
      >
        <h2>Files</h2>
        <input
          type="text"
          placeholder="Project ID"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <div style={{ marginBottom: "10px" }}>
          <button onClick={addFile} style={{ marginRight: "5px" }}>Add</button>
          <button onClick={saveProject} style={{ marginRight: "5px" }}>Save</button>
          <button onClick={loadProject} style={{ marginRight: "5px" }}>Load</button>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            Toggle Theme
          </button>
        </div>
        <ul style={{ listStyle: "none", padding: 0, overflowY: "auto", height: "calc(100% - 100px)" }}>
          {Object.keys(files).map((filename) => (
            <li key={filename} style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span
                onClick={() => setActiveFile(filename)}
                style={{
                  cursor: "pointer",
                  fontWeight: activeFile === filename ? "bold" : "normal",
                  color: activeFile === filename ? "blue" : "black",
                }}
              >
                {filename}
              </span>
              <div>
                <button onClick={() => renameFile(filename)} style={{ marginRight: "3px" }}>✏️</button>
                <button onClick={() => deleteFile(filename)}>🗑️</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1 }}>
        <Sandpack
          template="react"
          files={files}
          activeFile={activeFile}
          onChange={updateCode}
          options={{ editorHeight: window.innerHeight }}
          theme={theme === "dark" ? "dark" : "light"}
          customSetup={{ dependencies: { react: "18.2.0", "react-dom": "18.2.0" } }}
        />
      </div>
    </div>
  );
}

export default App;
