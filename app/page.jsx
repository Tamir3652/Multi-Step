"use client";

import { useState } from "react";

import AccountStep from "./components/AccountStep";

import PersonalStep from "./components/PersonalStep";

import ProfileStep from "./components/ProfileStep";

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

  return (
    <div className="min-h-screen flex items-center justify-center">
      {step === 1 && (
        <AccountStep
          username={username}
          setUsername={setUsername}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          onNext={() => setStep(2)}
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
        />
      )}
    </div>
  );
}
