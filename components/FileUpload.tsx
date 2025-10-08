// components/FileUpload.tsx
export default function FileUpload() {
    async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
      const file = e.target.files?.[0];
      if (!file) return;
  
      const formData = new FormData();
      formData.append("file", file);
  
      await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
    }
  
    return <input type="file" onChange={handleUpload} />;
  }