import Image from "next/image";

const AppLogo = () => {
  return (
    <>
      <Image
      loading="lazy"
        src="/assets/logo.svg"
        className="hidden md:block w-24 h-24"
        alt="Dtunes Logo"
        width={0}
        height={0}
      />
      <Image
      loading="lazy"
        src="/assets/logo-mobile.png"
        className="md:hidden"
        alt="Dtunes Logo"
        width={64}
        height={25}
      />
    </>
  );
};

export default AppLogo;
