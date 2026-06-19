import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Jydes Digital" },
      { name: "description", content: "Get in touch with the Jydes Digital team. We're here to help." },
      { property: "og:title", content: "Contact Jydes Digital" },
      { property: "og:description", content: "Reach out by email, phone or WhatsApp — we typically reply within 2 hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="container-page py-12 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric">Get in touch</p>
        <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">We're here to help</h1>
        <p className="mt-3 text-muted-foreground">Questions about a product, your order, or returns? Our team replies in under 2 hours.</p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {[
          { icon: Mail, label: "Email", value: "hello@jydes.digital" },
          { icon: Phone, label: "Phone", value: "+1 (555) 555-0100" },
          { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp" },
          { icon: MapPin, label: "Address", value: "100 Tech Avenue, SF" },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-5 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-electric/10 text-electric">
              <c.icon size={20} />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
            <p className="mt-1 text-sm font-medium">{c.value}</p>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — we'll be in touch soon."); }}
        className="mx-auto mt-12 max-w-2xl rounded-3xl border border-border bg-card p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5"><Label>Name</Label><Input placeholder="Your name" required /></div>
          <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="you@example.com" required /></div>
        </div>
        <div className="mt-4 space-y-1.5"><Label>Subject</Label><Input placeholder="How can we help?" required /></div>
        <div className="mt-4 space-y-1.5"><Label>Message</Label><Textarea placeholder="Tell us a bit more…" rows={5} required /></div>
        <Button type="submit" size="lg" className="mt-6 w-full bg-navy hover:bg-electric"><Send size={14} /> Send message</Button>
      </form>
    </div>
  );
}
