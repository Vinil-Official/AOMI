import UHeader from '../../../Components/UHeader'
import AcademySection from './Component/AcademySection';
import GridSection from './Component/GridSection';
export default function Rooms() {
  return (
    <>
      <UHeader
        video="https://framerusercontent.com/assets/wdBj1H4DuwHbtENtarIC7gKtni4.mp4"
        subtitle="From green morning to golden evening"
        title="Academy"
        description="Small classes in the green house: the matcha ritual, the tea flight and the craft of a slow, considered table."
      />
      <AcademySection/>
      <GridSection/>
    </>
  );
}