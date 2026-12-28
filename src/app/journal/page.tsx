"use client"

import UHeader from '../../../Components/UHeader'
import CardSection from '../../../Components/CardSection';
import { usePathname } from "next/navigation";
import {journalData}  from "../journal/JournalDB"

export default function Rooms() {
  const pathname = usePathname();
  console.log(pathname)
  return (
    <>
      <UHeader
        video="https://framerusercontent.com/assets/yf7Z8hEJg3pu7DU8UUPrnZ4Fvvc.mp4"
        subtitle="Notes from the green house"
        title="Journal"
        description="Rituals, design notes and the botanicals behind the menu, written by the people who pour every day."
      />
      <CardSection pathname={pathname} products={journalData}/>
      
    </>
  );
}