"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, Church, Loader2, CheckCircle2 } from "lucide-react";
import { GoEditUserProfile } from "@/lib/goedit/types";
import { GoEditLogo } from "./GoEditLogo";

interface AuthModalProps {
  open: boolean;
  initialMode?: "login" | "register" | "forgot";
  onClose: () => void;
  onSuccess: (user: GoEditUserProfile) => void;
}

export function AuthModal({
  open,
  initialMode = "login",
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register" | "forgot" | "reset">(
    initialMode
  );
  const [name, setName] = useState("");
  const [churchName, setChurchName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await fetch("/api/goedit/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Login failed");
        onSuccess(data.user);
        onClose();
      } else if (mode === "register") {
        const res = await fetch("/api/goedit/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, churchName }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Registration failed");
        onSuccess(data.user);
        onClose();
      } else if (mode === "forgot") {
        const res = await fetch("/api/goedit/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Request failed");
        if (data.resetToken) {
          setResetToken(data.resetToken);
        }
        setInfo(data.message || "Reset code generated.");
        setMode("reset");
      } else if (mode === "reset") {
        const res = await fetch("/api/goedit/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: resetToken, newPassword }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Reset failed");
        setInfo("Password updated! Please sign in with your new password.");
        setMode("login");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-up">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-go-border">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-go-muted hover:bg-go-surfaceAlt hover:text-go-charcoal transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <GoEditLogo size="md" showTagline />
          <h2 className="mt-4 text-xl font-bold text-go-charcoal">
            {mode === "login" && "Welcome back"}
            {mode === "register" && "Create your Go-edit account"}
            {mode === "forgot" && "Reset your password"}
            {mode === "reset" && "Enter reset code"}
          </h2>
          <p className="text-sm text-go-muted mt-1">
            {mode === "login" &&
              "Sign in to sync your church designs, drafts, and uploads."}
            {mode === "register" &&
              "Save unlimited church programmes, posters, and assets privately."}
            {mode === "forgot" &&
              "Enter your email to generate a password reset code."}
            {mode === "reset" &&
              "Paste your reset code and choose a new password."}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 flex items-start gap-2 rounded-xl bg-lime-50 border border-lime-200 px-3.5 py-2.5 text-sm text-lime-900">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-go-lime" />
            <span>{info}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-go-ink mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-go-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Pastor Sarah Jenkins"
                    className="w-full rounded-xl border border-go-border bg-go-bg pl-9 pr-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-go-ink mb-1.5">
                  Church / Ministry Name (optional)
                </label>
                <div className="relative">
                  <Church className="w-4 h-4 text-go-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    value={churchName}
                    onChange={(e) => setChurchName(e.target.value)}
                    placeholder="Grace Community Church"
                    className="w-full rounded-xl border border-go-border bg-go-bg pl-9 pr-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {(mode === "login" || mode === "register" || mode === "forgot") && (
            <div>
              <label className="block text-xs font-semibold text-go-ink mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-go-muted absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@church.org"
                  className="w-full rounded-xl border border-go-border bg-go-bg pl-9 pr-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {(mode === "login" || mode === "register") && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-go-ink">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setMode("forgot");
                    }}
                    className="text-xs font-medium text-go-muted hover:text-go-charcoal"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-go-muted absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-go-border bg-go-bg pl-9 pr-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {mode === "reset" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-go-ink mb-1.5">
                  Reset Code
                </label>
                <input
                  type="text"
                  required
                  value={resetToken}
                  onChange={(e) => setResetToken(e.target.value)}
                  className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-go-ink mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-go-charcoal px-4 py-3 text-sm font-semibold text-white hover:bg-black transition disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === "login" && "Sign In"}
            {mode === "register" && "Create Free Account"}
            {mode === "forgot" && "Generate Reset Code"}
            {mode === "reset" && "Update Password"}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-go-border text-center text-sm text-go-muted">
          {mode === "login" ? (
            <>
              New to Go-edit?{" "}
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setMode("register");
                }}
                className="font-semibold text-go-charcoal hover:underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setMode("login");
                }}
                className="font-semibold text-go-charcoal hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
