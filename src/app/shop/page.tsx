
"use client"
import UHeader from '../../../Components/UHeader'
// import CardSection from './Component/CardSection';
import CardSection from '../../../Components/CardSection';
import { usePathname } from "next/navigation";
import {shopProducts} from './ShopDB'

export default function Rooms() {
  const pathname = usePathname();
  console.log(pathname)
  return (
    <>
      <UHeader
        video="https://framerusercontent.com/assets/AeAOjViJwO8CEbN771cdCcZWpU.mp4"
        subtitle="Rituals to take home"
        title="Shop"
        description="Matcha sets, hand finished ceramics and candles that follow the day. A piece of the green house, wrapped to go."
      />
      <CardSection pathname={pathname} 
      products={shopProducts}
      />
    </>
  );
}