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
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function PersonalStep({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  gender,
  setGender,
  birthdate,
  setBirthdate,
  onBack,
  onNext,
}) {
  const [error, setError] = useState("");

  function handleContinue() {
    if (firstName.trim() === "") {
      setError("Please enter your first name.");
      return;
    }

    if (lastName.trim() === "") {
      setError("Please enter your last name.");
      return;
    }

    if (gender === "") {
      setError("Please select a gender.");
      return;
    }

    if (birthdate === "") {
      setError("Please enter your birthdate.");
      return;
    }

    setError("");
    onNext();
  }

  return (
    <Card className="w-full max-w-[480px] rounded-xl text-sm shadow-sm [--card-spacing:--spacing(6)]">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Personal details
        </CardTitle>
        <CardDescription className="text-sm">
          Step 2 of 3 — Tell us a bit about yourself.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex gap-4">
          <div className="flex flex-1 flex-col gap-2">
            <Label htmlFor="firstName" className="text-sm font-medium">
              First name
            </Label>
            <Input
              id="firstName"
              placeholder="Alex"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="h-10 bg-white px-3 text-sm md:text-sm"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <Label htmlFor="lastName" className="text-sm font-medium">
              Last name
            </Label>
            <Input
              id="lastName"
              placeholder="Rivera"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="h-10 bg-white px-3 text-sm md:text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="gender" className="text-sm font-medium">
            Gender
          </Label>
          <Select
            value={gender === "" ? null : gender}
            onValueChange={(value) => setGender(value)}
          >
            <SelectTrigger
              id="gender"
              className="h-10 w-full bg-white px-3 text-sm data-[size=default]:h-10"
            >
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="birthdate" className="text-sm font-medium">
            Birthdate
          </Label>
          <Input
            id="birthdate"
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            className="h-10 bg-white px-3 text-sm md:text-sm"
          />
        </div>
        {error !== "" && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
      <CardFooter className="justify-between border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="h-10 gap-1.5 rounded-lg bg-white px-4 text-sm"
        >
          <ArrowLeft className="size-4" /> Back
        </Button>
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
