import Image from "next/image";
import Link from "next/link";

interface DockItem {
  id: string;
  href: string;
  title: string;
  src: string;
  width: number;
  height: number;
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: "portfolio",
    href: "https://portfolio-5lcr.vercel.app/",
    title:
      "Personal portfolio showcasing my work, projects, technical skills, and experience building digital products.",
    src: "/g.png",
    width: 20,
    height: 20,
  },
  {
    id: "talo",
    href: "https://talo-plum.vercel.app/login",
    title:
      "Tansforms any learning goal into a structured, personalized course using artificial intelligence.",
    src: "/talo.png",
    width: 20,
    height: 20,
  },
  {
    id: "password-api",
    href: "https://password-security-api-r0y8.onrender.com/",
    title:
      "Generate cryptographically secure passwords and evaluate the strength of existing ones.",
    src: "/password-api.png",
    width: 20,
    height: 20,
  },
  {
    id: "refine",
    href: "https://refine-steel.vercel.app/",
    title:
      "prompt refinement tool designed to help users transform incomplete ideas into clear, structured, and actionable prompts.",
    src: "/refine.png",
    width: 20,
    height: 20,
  },
  {
    id: "rise",
    href: "https://rise-inky-rho.vercel.app/login",
    title:
      "A personal wellness application that turns how you feel into small, concrete, and realistic actions.",
    src: "/rise.png",
    width: 20,
    height: 15,
  },
  {
    id: "mova",
    href: "https://mova-sepia.vercel.app/",
    title:
      "A minimalist task management application designed to help you capture thoughts, organize priorities, and focus on what matters.",
    src: "/mova.png",
    width: 20,
    height: 15,
  },
];

export function Dock() {
  const [primaryItem, ...secondaryItems] = DOCK_ITEMS;

  return (
    <div className="flex flex-col items-center rounded-lg border border-zinc-800 bg-zinc-900/90 p-2 shadow-lg backdrop-blur-sm opacity-50 hover:opacity-100 transition-opacity duration-300">
      {primaryItem && (
        <Link
          href={primaryItem.href}
          title={primaryItem.title}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-zinc-500 transition hover:text-white"
        >
          <Image
            src={primaryItem.src}
            alt=""
            width={primaryItem.width}
            height={primaryItem.height}
          />
        </Link>
      )}

      <div className="flex max-h-0 flex-col items-center gap-4 overflow-hidden opacity-0 transition-all duration-1200 group-hover:max-h-60 group-hover:py-1 group-hover:opacity-100 group-focus-within:max-h-60 group-focus-within:py-1 group-focus-within:opacity-100">
        {secondaryItems.map((item, index) => (
          <Link
            key={item.id}
            href={item.href}
            title={item.title}
            target="_blank"
            rel="noopener noreferrer"
            className={`cursor-pointer text-zinc-500 transition hover:text-white ${
              index === 0 ? "pt-4" : ""
            }`}
          >
            <Image
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
