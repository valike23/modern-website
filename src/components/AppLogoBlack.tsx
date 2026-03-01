import Image from "next/image";

const AppLogoBlack = () => {
  return (
    <>
      <Image
        src="/assets/logo-black.svg"
        className="hidden md:block w-24 h-24"
        alt="Dtunes Logo"
        width={0}
        height={0}
        priority
      />
      <Image
      loading="lazy"
        src="/assets/logo-black-mobile.png"
        className="md:hidden"
        alt="Dtunes Logo"
        width={64}
        height={25}
      />
    </>
  );
};

export default AppLogoBlack;
