
import UHeader from '../../../Components/UHeader'
import ReserveSection from './Combonent/ReserveSection';
export default function Reserve(){

    return(
        <>
         <UHeader
            video="https://framerusercontent.com/assets/AeAOjViJwO8CEbN771cdCcZWpU.mp4"
            subtitle="Rituals to take home"
            title="Reserve"
            description="Matcha sets, hand finished ceramics and candles that follow the day. A piece of the green house, wrapped to go."
          />
          <ReserveSection
          contact={{
    address: "Your Hotel Address",
    phones: ["Your Reservation Number"],
    email: "Your Hotel Email",
    checkIn: "2:00 PM",
    deskLabel: "24/7 DESK",
    mapLabel: "SAHANA CASTLE",
  }}
          />
        </>
         
    );
}