"use client";

import UHeader from "../../../Components/UHeader";
import JournalCards from "./Components/JournalCards";

export default function Journal() {
  return (
    <>
      <UHeader
        video="https://framerusercontent.com/assets/yf7Z8hEJg3pu7DU8UUPrnZ4Fvvc.mp4"
        subtitle="Notes from the green house"
        title="Journal"
        description="Rituals, design notes and the botanicals behind the menu, written by the people who pour every day."
      />

      <JournalCards />
    </>
  );
}