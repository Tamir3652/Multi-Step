"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function AccountStep({
  username,
  setUsername,
  email,
  setEmail,
  password,
  setPassword,
  onNext,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleContinue() {
    if (username.trim() === "") {
      setError("Please enter a username.");
      return;
    }

    if (email.trim() === "") {
      setError("Please enter an email.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError("");
    onNext();
  }

  return (
    <Card className="w-full max-w-[480px] rounded-xl text-sm shadow-sm [--card-spacing:--spacing(6)]">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Create your account
        </CardTitle>
        <CardDescription className="text-sm">
          Step 1 of 3 — Set up your login credentials.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="username" className="text-sm font-medium">
            Username
          </Label>
          <Input
            id="username"
            placeholder="alex.rivera"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-10 bg-white px-3 text-sm md:text-sm"
          />
          <p className="text-sm text-muted-foreground">
            This will be your public handle.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-sm font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 bg-white px-3 text-sm md:text-sm"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 bg-white px-3 pr-10 text-sm md:text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            Must be at least 8 characters.
          </p>
        </div>
        {error !== "" && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
      <CardFooter className="justify-end border-t">
        <Button
          type="button"
          onClick={handleContinue}
          className="h-10 gap-1.5 rounded-lg px-4 text-sm"
        >
          Continue <ArrowRight className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
