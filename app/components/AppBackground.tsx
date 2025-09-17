import Image from "next/image";

export default function AppBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
      <Image
        src="/bg.png"
        alt=""
        width={580}
        height={580}
        priority
        aria-hidden
        className="opacity-20"
      />
    </div>
  );
}
