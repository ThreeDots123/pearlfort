import HeroComponent from "./hero";
import NavigationComponent from "@/components/navigation";
import ContactUsInfo from "./contact-us";

export default function ContactUsComponent() {
  return (
    <>
      <NavigationComponent />
      <HeroComponent />
      <ContactUsInfo />
    </>
  );
}
