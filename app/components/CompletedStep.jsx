import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

export default function CompletedStep({
  username,
  firstName,
  lastName,
  profilePicture,
  onStartOver,
}) {
  let imageLabel = "Skipped";

  if (profilePicture) {
    imageLabel = "Uploaded";
  }

  const rows = [
    { label: "Account", value: "@" + username },
    { label: "Personal details", value: firstName + " " + lastName },
    { label: "Profile image", value: imageLabel },
  ];

  return (
    <Card className="w-full max-w-[480px] rounded-xl text-sm shadow-sm [--card-spacing:--spacing(6)]">
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-green-600 text-white">
            <Check className="size-6" strokeWidth={2.5} />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Account created
          </CardTitle>
          <CardDescription className="text-sm">
            Your registration is complete. All three steps have been saved.
          </CardDescription>
        </div>
        <div className="overflow-hidden rounded-lg border">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 border-b px-4 py-3 last:border-b-0"
            >
              <span className="text-sm text-muted-foreground">{row.label}</span>
              <span className="text-right text-sm text-foreground">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="justify-between border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onStartOver}
          className="h-10 rounded-lg bg-white px-4 text-sm"
        >
          Start over
        </Button>
        <Button type="button" className="h-10 gap-1.5 rounded-lg px-4 text-sm">
          Go to dashboard <ArrowRight className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
