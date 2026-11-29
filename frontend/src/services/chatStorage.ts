
import type { ChatSession } from "../types/chat";

const STORAGE_KEY = "automatic-worker-chats";

export function loadChats(): ChatSession[] {
  try {
    const storedChats = localStorage.getItem(STORAGE_KEY);

    if (!storedChats) {
      return [];
    }

    return JSON.parse(storedChats) as ChatSession[];
  } catch {
    return [];
  }
}

export function saveChats(chats: ChatSession[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  } catch (error) {
    console.error("Unable to save chats:", error);
  }
}
