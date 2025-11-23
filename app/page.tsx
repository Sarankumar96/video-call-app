"use client";
import { useRef } from "react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

export default function Home() {
  const roomId = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleClick = () => {
    router.push(`/room/${roomId.current?.value}`);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        alignItems: "center",
        height: "95vh",
        width: "300px",
        margin: " auto",
      }}
    >
      <input
        type="text"
        placeholder="Enter meeting id"
        style={{ padding: "4px" }}
        ref={roomId}
      />
      <button
        type="submit"
        style={{
          background: "black",
          color: "white",
          border: "none",
          padding: "4px 15px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={handleClick}
      >
        Join
      </button>
    </div>
  );
}
