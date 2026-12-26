import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="Perioxia Technology"
      width={859}
      height={243}
      priority
      className={`h-12 w-auto sm:h-14 ${className}`}
    />
  );
}
