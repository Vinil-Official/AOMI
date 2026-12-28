"use client"

import UHeader from '../../../Components/UHeader'
import CardSection from '../../../Components/CardSection';
import { usePathname } from "next/navigation";
import { eventsData } from './EventDB';
export default function Rooms() {
  const pathname = usePathname();
  console.log(pathname)
  return (
    <>
      <UHeader
        video="https://framerusercontent.com/assets/DI7xYaO8JOxReghaimPWOTeQBv0.mp4"
        subtitle="Gather under the canopy"
        title="Events"
        description="Private dinners, brand evenings and team days, hosted in a living green house that turns from green to gold."
      />
      <CardSection pathname={pathname} products={eventsData}/>
    </>
  );
}