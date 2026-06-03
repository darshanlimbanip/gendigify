import { cn } from "@/lib/utils";
import clientLogo1 from "@/assets/clients-logo/1.png";
import clientLogo2 from "@/assets/clients-logo/2.png";
import clientLogo3 from "@/assets/clients-logo/3.png";
import clientLogo4 from "@/assets/clients-logo/4.png";
import clientLogo5 from "@/assets/clients-logo/5.png";
import clientLogo6 from "@/assets/clients-logo/6.png";
import clientLogo7 from "@/assets/clients-logo/7.png";
import clientLogo8 from "@/assets/clients-logo/8.png";
import clientLogo9 from "@/assets/clients-logo/9.png";
import clientLogo10 from "@/assets/clients-logo/10.png";

const clientLogos = [
  clientLogo1,
  clientLogo2,
  clientLogo3,
  clientLogo4,
  clientLogo5,
  clientLogo6,
  clientLogo7,
  clientLogo8,
  clientLogo9,
  clientLogo10,
] as const;

type ClientLogosProps = {
  className?: string;
};

export function ClientLogos({ className }: ClientLogosProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5",
        className,
      )}
    >
      {clientLogos.map((src, index) => (
        <div
          key={src}
          className="flex h-20 items-center justify-center rounded-xl border border-border bg-card p-4 shadow-card sm:h-24"
        >
          <img
            src={src}
            alt={`Client logo ${index + 1}`}
            width={160}
            height={80}
            loading="lazy"
            className="max-h-12 w-full object-contain sm:max-h-14"
          />
        </div>
      ))}
    </div>
  );
}
