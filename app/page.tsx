"use client";
import { useState } from "react";
import VideoUpload from "../components/VideoUpload";
import VideoList from "../components/VideoList";

export default function Home() {
  const [refreshVideos, setRefreshVideos] = useState(false);
  const [activeTab, setActiveTab] = useState<"upload" | "list">("list");

  const handleUploadSuccess = () => {
    setRefreshVideos(!refreshVideos);
    setActiveTab("list");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-8">Video Streamer</h1>
        
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab("list")}
              className={`px-6 py-2 rounded-md transition-colors ${
                activeTab === "list"
                  ? "bg-blue-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Video Library
            </button>
            <button
              onClick={() => setActiveTab("upload")}
              className={`px-6 py-2 rounded-md transition-colors ${
                activeTab === "upload"
                  ? "bg-blue-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Upload Video
            </button>
          </div>
        </div>

        {activeTab === "upload" && (
          <VideoUpload onUploadSuccess={handleUploadSuccess} />
        )}
        
        {activeTab === "list" && (
          <VideoList refresh={refreshVideos} />
        )}
      </div>
    </div>
  );
}
