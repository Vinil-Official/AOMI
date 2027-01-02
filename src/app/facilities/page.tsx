import FacilityHeader from "./Component/FacilityHeader";
// import ScrollFacility from "./Component/ScrollFacility";
import ScrollFacility from "../../../Components/FacilitiesSection";
import InclusiveFacilities from "./Component/InclusiveFacilities";
import HighlightedAmenities from "./Component/HighlightedAmenities";
import BasicAmenities from "./Component/BasicAmenities";
import SafetySecurity from "./Component/SafetySecurity";
import GeneralServices from "./Component/GeneralServices";
import OtherFacilities from "./Component/OtherFacilities";
import FacilityHeaderImg from "@/Resourse_Base/FacilityHeader.webp";
import FacilityEnd from "./Component/FacilityEnd"
import FacilityEndImg from "@/Resourse_Base/FacilityEnd.webp"
import CulinarySection from "./Component/CulinaryMenuSection";
import culinaryMenu from "@/Resourse_Base/culinary_menu.webp"
import PrivateEventsSection from "./Component/PrivateEventsSection";
import EventImg from "@/Resourse_Base/Eventsection.webp"
export default function FacilitiesPage() {
  return (
    <>
      <FacilityHeader
        backgroundImage={FacilityHeaderImg}/>
      <ScrollFacility/>
      <InclusiveFacilities/>
      <CulinarySection image={culinaryMenu}/>
      <PrivateEventsSection image={EventImg} />
      <HighlightedAmenities/>
      <BasicAmenities/>
      <SafetySecurity/>
      <GeneralServices/>
      <OtherFacilities/>
      <FacilityEnd backgroundImage={FacilityEndImg} />      
    </>
  );
}