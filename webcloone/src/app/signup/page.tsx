export default function SignupPage() {
  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Create your account</h1>
      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Full name</label>
          <input className="w-full rounded-md border px-3 py-2" type="text" placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <input className="w-full rounded-md border px-3 py-2" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Password</label>
          <input className="w-full rounded-md border px-3 py-2" type="password" placeholder="••••••••" />
        </div>
        <button className="w-full rounded-md bg-black text-white px-4 py-2 text-sm hover:bg-black/85">Sign up</button>
      </form>
    </div>
  );
}


