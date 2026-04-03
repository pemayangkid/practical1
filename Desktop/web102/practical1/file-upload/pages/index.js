import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import axios from "axios";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export default function Home() {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");

  const { handleSubmit } = useForm();

  // ── Validation ──────────────────────────────────────────────
  const validateFile = (f) => {
    if (!f) return "Please select a file.";
    if (!ACCEPTED_TYPES.includes(f.type))
      return "Only JPG, PNG, or PDF files are allowed.";
    if (f.size > MAX_SIZE) return "File must be under 5MB.";
    return "";
  };

  // ── Drag & Drop ─────────────────────────────────────────────
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      setFileError("File rejected. Check type and size.");
      setFile(null);
      return;
    }
    const f = acceptedFiles[0];
    const err = validateFile(f);
    setFileError(err);
    if (!err) setFile(f);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [], "image/png": [], "application/pdf": [] },
    maxSize: MAX_SIZE,
    multiple: false,
  });

  // ── Submit ───────────────────────────────────────────────────
  const onSubmit = async () => {
    const err = validateFile(file);
    if (err) { setFileError(err); return; }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setStatus("uploading");
      setProgress(0);

      await axios.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          const pct = Math.round((e.loaded * 100) / e.total);
          setProgress(pct);
        },
      });

      setStatus("success");
    } catch (error) {
      setStatus("error");
      console.error(error);
    }
  };

  // ── UI ───────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 500, margin: "60px auto", fontFamily: "sans-serif" }}>
      <h1>File Upload</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Drag & Drop Zone */}
        <div
          {...getRootProps()}
          style={{
            border: `2px dashed ${isDragActive ? "#0070f3" : "#ccc"}`,
            borderRadius: 8,
            padding: 40,
            textAlign: "center",
            background: isDragActive ? "#f0f7ff" : "#fafafa",
            cursor: "pointer",
            marginBottom: 12,
          }}
        >
          <input {...getInputProps()} />
          {isDragActive ? (
            <p>Drop the file here...</p>
          ) : (
            <p>Drag & drop a file here, or click to select</p>
          )}
          <small>Accepted: JPG, PNG, PDF · Max 5MB</small>
        </div>

        {/* Selected file name */}
        {file && <p>📄 Selected: <strong>{file.name}</strong></p>}

        {/* Validation error */}
        {fileError && <p style={{ color: "red" }}>{fileError}</p>}

        {/* Progress bar */}
        {status === "uploading" && (
          <div style={{ margin: "12px 0" }}>
            <div style={{ background: "#eee", borderRadius: 4, overflow: "hidden" }}>
              <div
                style={{
                  height: 10,
                  width: `${progress}%`,
                  background: "#0070f3",
                  transition: "width 0.2s",
                }}
              />
            </div>
            <small>{progress}%</small>
          </div>
        )}

        {/* Status messages */}
        {status === "success" && <p style={{ color: "green" }}>✅ Upload successful!</p>}
        {status === "error" && <p style={{ color: "red" }}>❌ Upload failed. Try again.</p>}

        <button
          type="submit"
          disabled={status === "uploading"}
          style={{
            padding: "10px 24px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          {status === "uploading" ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
}