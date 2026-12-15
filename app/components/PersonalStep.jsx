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
  return (
    <Card className="w-[480px]">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Personal details</CardTitle>
        <CardDescription>
          Step 2 of 3 — Tell us a bit about yourself.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <Label htmlFor="firstName">First name</Label>
            <Input
              id="firstName"
              placeholder="Tamir"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <Label htmlFor="lastName">Last name</Label>
            <Input
              id="lastName"
              placeholder="Enebish"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label>Gender</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="birthdate">Birthdate</Label>
          <Input
            id="birthdate"
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft /> Back
        </Button>
        <Button onClick={onNext}>
          Continue <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
}
