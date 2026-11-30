import Image from "next/image";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { getConfiguredContactFields, siteConfig } from "@/config/site";

export function Header() {
  const contact = getConfiguredContactFields();
  const hasTopBar =
    Boolean(contact.phone || contact.email || contact.businessHours) ||
    Object.values(siteConfig.socialLinks).some((value) => value.trim());

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm"
      style={
        {
          "--header-offset": hasTopBar ? "112px" : "73px",
        } as React.CSSProperties
      }
    >
      <TopBar />
      <Container className="flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center">
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={220}
            height={72}
            className="h-11 w-auto object-contain sm:h-12"
            priority
          />
        </Link>

        <DesktopNavigation />

        <div className="flex items-center gap-3">
          <ButtonLink
            href="/request-quote"
            className="hidden sm:inline-flex"
            size="sm"
          >
            Request a Quote
          </ButtonLink>
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
