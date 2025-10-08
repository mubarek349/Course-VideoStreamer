// pages/index.tsx
import FileUpload from "@/components/FileUpload";
import ChatBox from "@/components/ChatBox";

export default function Home() {
  return (
    <main>
      <h1>Document-Driven AI Assistant</h1>
      <FileUpload />
      <ChatBox />
    </main>
  );
}