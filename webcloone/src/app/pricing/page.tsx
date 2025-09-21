export default function PricingPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Pricing</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Starter", "Pro", "Elite"].map((tier, i) => (
          <div key={tier} className="rounded-lg border p-6">
            <div className="text-lg font-semibold">{tier}</div>
            <div className="text-3xl font-bold mt-2">₹{[9999, 19999, 34999][i]}</div>
            <ul className="mt-4 space-y-2 text-sm text-black/70">
              <li>Mentor support</li>
              <li>Projects & certificate</li>
              <li>Placement assistance</li>
            </ul>
            <button className="mt-4 w-full rounded-md bg-black text-white px-4 py-2 text-sm hover:bg-black/85">Enroll</button>
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">FAQs</h2>
        <div className="divide-y rounded-md border">
          {[
            { q: "Do you offer scholarships?", a: "Yes, limited scholarships are available." },
            { q: "Can I pay in EMIs?", a: "Yes, flexible EMI options are available." },
            { q: "Is there a refund policy?", a: "7‑day refund policy for eligible cases." },
          ].map((f) => (
            <details key={f.q} className="p-4 group">
              <summary className="cursor-pointer text-sm font-medium">{f.q}</summary>
              <p className="mt-2 text-sm text-black/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}


