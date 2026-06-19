import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ChevronRight, Lock, CreditCard, Truck, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/stores/shop";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Jydes Digital" }, { name: "description", content: "Complete your purchase securely." }] }),
  component: CheckoutPage,
});

const steps = ["Shipping", "Payment", "Review"] as const;

function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal());
  const clear = useCart((s) => s.clear);
  const [pay, setPay] = useState("card");

  const shipping = subtotal > 99 ? 0 : 14.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (done) {
    return (
      <div className="container-page py-24 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-success/10 text-success">
          <Check size={48} />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold">Order confirmed!</h1>
        <p className="mt-2 text-sm text-muted-foreground">Order #JD-{Date.now().toString().slice(-8)} · A confirmation has been emailed to you.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild variant="outline"><Link to="/account">View order</Link></Button>
          <Button asChild className="bg-navy hover:bg-electric"><Link to="/">Continue shopping</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Checkout</h1>

      <ol className="mt-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center">
            <div className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium",
              i === step ? "bg-navy text-navy-foreground" : i < step ? "text-success" : "text-muted-foreground",
            )}>
              <span className={cn(
                "grid h-6 w-6 place-items-center rounded-full text-xs",
                i === step ? "bg-electric text-electric-foreground" : i < step ? "bg-success text-success-foreground" : "bg-muted",
              )}>
                {i < step ? <Check size={12} /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={cn("mx-2 h-px flex-1", i < step ? "bg-success" : "bg-border")} />}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          {step === 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2"><Truck size={18} className="text-electric" /><h2 className="font-display text-xl font-bold">Shipping Address</h2></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" placeholder="Jane Doe" />
                <Field label="Email" type="email" placeholder="jane@example.com" />
                <Field label="Phone" placeholder="+1 555-000-0000" />
                <Field label="Country" placeholder="United States" />
                <div className="sm:col-span-2"><Field label="Street address" placeholder="100 Tech Avenue" /></div>
                <Field label="City" placeholder="San Francisco" />
                <Field label="ZIP" placeholder="94105" />
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2"><CreditCard size={18} className="text-electric" /><h2 className="font-display text-xl font-bold">Payment Method</h2></div>
              <RadioGroup value={pay} onValueChange={setPay} className="grid gap-3">
                {[
                  { v: "card", label: "Credit / Debit Card", icon: CreditCard, desc: "Visa, Mastercard, Amex" },
                  { v: "wallet", label: "Digital Wallet", icon: Wallet, desc: "Apple Pay, Google Pay" },
                  { v: "cod", label: "Cash on Delivery", icon: Truck, desc: "Pay when you receive" },
                ].map((m) => (
                  <label key={m.v} className={cn("flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition", pay === m.v ? "border-electric bg-electric/5" : "border-border")}>
                    <RadioGroupItem value={m.v} />
                    <m.icon size={20} className="text-electric" />
                    <div className="flex-1"><p className="font-semibold">{m.label}</p><p className="text-xs text-muted-foreground">{m.desc}</p></div>
                  </label>
                ))}
              </RadioGroup>
              {pay === "card" && (
                <div className="grid gap-4 pt-4 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Field label="Card number" placeholder="1234 5678 9012 3456" /></div>
                  <Field label="Expiry" placeholder="MM/YY" />
                  <Field label="CVV" placeholder="123" />
                </div>
              )}
            </div>
          )}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold">Review Your Order</h2>
              <div className="divide-y divide-border rounded-xl border border-border">
                {items.map(({ product, qty }) => (
                  <div key={product.id} className="flex items-center gap-3 p-4">
                    <img src={product.image} alt="" className="h-14 w-14 rounded-lg bg-muted object-contain p-1" />
                    <div className="flex-1 text-sm">
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {qty}</p>
                    </div>
                    <p className="font-display font-bold">{money(product.price * qty)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            {step > 0 ? <Button variant="outline" onClick={() => setStep((s) => s - 1)}>Back</Button> : <div />}
            {step < 2 ? (
              <Button className="bg-navy hover:bg-electric" onClick={() => setStep((s) => s + 1)}>
                Continue <ChevronRight size={14} />
              </Button>
            ) : (
              <Button className="bg-electric hover:bg-electric/90" onClick={() => { clear(); setDone(true); toast.success("Order placed!"); }}>
                <Lock size={14} /> Place Order
              </Button>
            )}
          </div>
        </div>

        <aside className="h-fit space-y-3 rounded-2xl border border-border bg-card p-6">
          <p className="font-display font-bold">Order Summary</p>
          <div className="space-y-2 text-sm">
            <Row label={`Subtotal (${items.length})`} value={money(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : money(shipping)} />
            <Row label="Tax" value={money(tax)} />
            <div className="flex justify-between border-t border-border pt-3 font-display text-lg font-bold">
              <span>Total</span><span className="text-electric">{money(total)}</span>
            </div>
          </div>
          <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <Lock size={12} className="mr-1 inline" /> Your payment is 256-bit SSL encrypted.
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Input {...props} />
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="text-foreground">{value}</span></div>;
}
