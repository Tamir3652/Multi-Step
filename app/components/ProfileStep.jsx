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
  function handleFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Зураг 5MB-аас бага байх ёстой");
      return;
    }
    setProfilePicture(URL.createObjectURL(file));
  }
  return (
    <Card className="w-[480px]">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Profile image</CardTitle>
        <CardDescription>
          Step 3 of 3 — Upload a photo to personalize your profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="w-24 h-24 rounded-full border bg-muted flex items-center justify-center overflow-hidden">
          {profilePicture ? (
            <img
              src={profilePicture}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <User size={28} />
          )}
        </div>
        <label
          className="w-full border border-dashed rounded-lg p-8 flex flex-col items-center gap-2 cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files[0]);
          }}
        >
          <CloudUpload size={20} />
          <p className="font-medium">Click to upload or drag and drop</p>
          <p className="text-sm text-muted-foreground">
            PNG, JPG, or WEBP up to 5MB
          </p>
          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </label>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft /> Back
        </Button>
        <Button onClick={onComplete}>Complete registration</Button>
      </CardFooter>
    </Card>
  );
}
