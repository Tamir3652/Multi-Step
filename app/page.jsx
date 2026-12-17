"use client";

import { useState } from "react";
import AccountStep from "./components/AccountStep";
import PersonalStep from "./components/PersonalStep";
import ProfileStep from "./components/ProfileStep";
import CompletedStep from "./components/CompletedStep";
import Stepper from "./components/Stepper";
import { on } from "events";

export default function Home() {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);

  const [User, setUser] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    gender: "",
    birthdate: "",
    profilePicture: null,
  });

  function handleStartOver() {
    setStep(1);
    setUsername("");
    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
    setGender("");
    setBirthdate("");
    setProfilePicture(null);
  }

  function onNext(data) {
    setUser((prevUser) => ({
      ...prevUser,
      ...data,
    }));
    setStep((prevStep) => prevStep + 1);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 px-4 py-16">
      <Stepper step={step} />

      {step === 1 && (
        <AccountStep
          username={username}
          setUsername={setUsername}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          onNext={onNext}
        />
      )}

      {step === 2 && (
        <PersonalStep
          firstName={firstName}
          setFirstName={setFirstName}
          lastName={lastName}
          setLastName={setLastName}
          gender={gender}
          setGender={setGender}
          birthdate={birthdate}
          setBirthdate={setBirthdate}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <ProfileStep
          profilePicture={profilePicture}
          setProfilePicture={setProfilePicture}
          onBack={() => setStep(2)}
          onComplete={() => setStep(4)}
        />
      )}

      {step === 4 && (
        <CompletedStep
          username={username}
          firstName={firstName}
          lastName={lastName}
          profilePicture={profilePicture}
          onStartOver={handleStartOver}
        />
      )}
    </main>
  );
}
