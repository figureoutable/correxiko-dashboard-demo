"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const STORAGE_KEY = "correxiko-demo-unlocked";
const DEMO_PASSWORD = "Figures1!";

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setUnlocked(sessionStorage.getItem(STORAGE_KEY) === "1");
    setReady(true);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === DEMO_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setUnlocked(true);
      setError(false);
      setPassword("");
      return;
    }
    setError(true);
  }

  if (!ready) {
    return <div className="min-h-screen bg-background" />;
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm">
        <CardContent className="flex flex-col gap-5 pt-2">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-lg font-semibold text-primary-foreground">
              C
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Correxiko</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter the password to view this demo.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1.5 text-left">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                autoFocus
                autoComplete="current-password"
                className="h-10 rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none transition-shadow focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/30"
                placeholder="Enter password"
              />
            </label>

            {error && (
              <p className="text-sm text-negative">That password isn&apos;t right. Try again.</p>
            )}

            <Button type="submit" size="lg" className="mt-1 w-full rounded-xl">
              View dashboard
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
