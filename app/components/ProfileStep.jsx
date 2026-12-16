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
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, CloudUpload } from "lucide-react";

export default function ProfileStep({
  profilePicture,
  setProfilePicture,
  onBack,
  onComplete,
}) {
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(file) {
    if (!file) {
      return;
    }

    const isPng = file.type === "image/png";
    const isJpg = file.type === "image/jpeg";
    const isWebp = file.type === "image/webp";

    if (!isPng && !isJpg && !isWebp) {
      setError("Please choose a PNG, JPG, or WEBP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5MB or smaller.");
      return;
    }

    setError("");
    setProfilePicture(URL.createObjectURL(file));
  }

  let dropClass =
    "flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center";

  if (isDragging) {
    dropClass =
      "flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-neutral-900 bg-neutral-100 p-8 text-center";
  }

  return (
    <Card className="w-full max-w-[480px] rounded-xl text-sm shadow-sm [--card-spacing:--spacing(6)]">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Profile image
        </CardTitle>
        <CardDescription className="text-sm">
          Step 3 of 3 — Upload a photo to personalize your profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="flex size-24 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 text-neutral-400">
          {profilePicture ? (
            <img
              src={profilePicture}
              alt="Profile preview"
              className="size-full object-cover"
            />
          ) : (
            <User size={28} />
          )}
        </div>
        <label
          className={dropClass}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
        >
          <CloudUpload size={22} className="text-neutral-500" />
          <p className="text-sm font-medium text-foreground">
            Click to upload or drag and drop
          </p>
          <p className="text-sm text-muted-foreground">
            PNG, JPG, or WEBP up to 5MB
          </p>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
        </label>
        {error !== "" && (
          <p className="self-start text-sm text-destructive">{error}</p>
        )}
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
          onClick={onComplete}
          className="h-10 rounded-lg px-4 text-sm"
        >
          Complete registration
        </Button>
      </CardFooter>
    </Card>
  );
}
