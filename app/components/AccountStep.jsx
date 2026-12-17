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

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const accountSchema = z.object({
  username: z
    .string()
    .min(3, "Username 3 аас урт байх ёстой")
    .max(20, "Username 20 аас урт байх ёсгүй"),
  email: z.string().email("Email хаяг буруу байна"),
  password: z
    .string()
    .min(8, "Password 8 аас урт байх ёстой")
    .max(20, "Password 20 аас урт байх ёсгүй"),
});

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

  function handleContinue(data) {
    onNext(data);
    console.log("AccountStep data:", data);
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      username: username,
      email: email,
      password: password,
    },
  });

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
      <form onSubmit={handleSubmit(handleContinue)}>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="username" className="text-sm font-medium">
              Username
            </Label>
            <Input
              id="username"
              placeholder="alex.rivera"
              {...register("username")}
              className="h-10 bg-white px-3 text-sm md:text-sm"
            />
            <p className="text-sm text-muted-foreground">
              This will be your public handle.
            </p>
            {errors.username && (
              <p className="text-sm text-red-500">{errors.username.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="mail@example.com"
              {...register("email")}
              className="h-10 bg-white px-3 text-sm md:text-sm"
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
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
                {...register("password")}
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
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="justify-end border-t">
          <Button
            type="submit"
            className="h-10 gap-1.5 rounded-lg px-4 text-sm"
          >
            Continue <ArrowRight className="size-4" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
