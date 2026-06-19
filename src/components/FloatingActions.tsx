import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <>
      <a
        href="https://wa.me/15555550100"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elevated transition hover:scale-110"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634L3.16 19.8l3.494-.607z"/></svg>
      </a>
      <button
        onClick={() => setChatOpen((v) => !v)}
        className="fixed bottom-6 right-24 z-30 grid h-14 w-14 place-items-center rounded-full bg-electric text-electric-foreground shadow-elevated transition hover:scale-110"
        aria-label="Live chat"
      >
        {chatOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
      {chatOpen && (
        <div className="fixed bottom-24 right-6 z-30 w-80 overflow-hidden rounded-2xl border border-border bg-card shadow-elevated animate-fade-in-up">
          <div className="gradient-hero p-4 text-white">
            <p className="font-display font-semibold">Live Support</p>
            <p className="text-xs opacity-80">Typically replies in 2 minutes</p>
          </div>
          <div className="flex h-60 flex-col gap-3 overflow-y-auto p-4 text-sm">
            <div className="self-start rounded-2xl rounded-tl-sm bg-muted px-3 py-2">
              👋 Hey there! Need help finding the perfect device?
            </div>
            <div className="self-start rounded-2xl rounded-tl-sm bg-muted px-3 py-2">
              I'm here to help with specs, pricing or order tracking.
            </div>
          </div>
          <form className="flex border-t border-border p-2" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-1 rounded-md bg-transparent px-2 text-sm outline-none" placeholder="Type a message…" />
            <Button size="icon" className="bg-electric text-electric-foreground hover:bg-electric/90"><Send size={14} /></Button>
          </form>
        </div>
      )}
    </>
  );
}
