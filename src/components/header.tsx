"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";

export interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = (props) => {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "h-16 w-full rounded-lg flex items-center justify-between px-6",
        props.className,
      )}
      style={{
        backgroundImage: "url(/basta-shapes.svg)",
        backgroundRepeat: "repeat-x",
        backgroundSize: "auto 100%",
      }}
    >
      <div className="bg-[var(--color-basta-dark-blue)] rounded-lg p-2 shadow-sm">
        <Image
          src="/basta-logo-white.webp"
          alt="Basta Logo"
          width={120}
          height={32}
          className="h-8 w-auto"
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="gap-2 text-white hover:text-white bg-[var(--color-basta-dark-blue)] hover:bg-[var(--color-basta-dark-blue)]/80"
          >
            <Image
              src="/bars-3.svg"
              alt="Menu"
              width={20}
              height={20}
              className="w-5 h-5 brightness-0 invert"
            />
            Menu
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem className="flex items-center justify-between">
            Profile
            {pathname === "/profile" && (
              <Image
                src="/check.svg"
                alt="Current page"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            )}
          </DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Sign Out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
