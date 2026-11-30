import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { DetailPageFallback } from "@/components/shared/DetailPageFallback";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { JsonLd } from "@/components/shared/JsonLd";
import { getIndustries, getIndustryBySlug } from "@/lib/content/queries";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const industries = await getIndustries();
  return industries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.name,
    description: industry.shortDescription,
    path: industry.href,
    image: industry.image,
  });
}

async function IndustryDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: industry.name,
          description: industry.shortDescription,
          url: industry.href,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: industry.href },
        ])}
      />
      <PageHero
        title={industry.name}
        description={industry.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />
      <section className="bg-white py-14 md:py-16">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div
              className={`relative aspect-4/3 overflow-hidden border border-border ${
                industry.image.includes("retail-logo") ||
                industry.image.endsWith("/solutions/logo.png")
                  ? "bg-navy"
                  : ""
              }`}
            >
              <Image
                src={industry.image}
                alt={industry.imageAlt}
                fill
                className={
                  industry.image.includes("retail-logo") ||
                  industry.image.endsWith("/solutions/logo.png")
                    ? "object-contain p-8"
                    : "object-cover"
                }
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-base leading-relaxed text-secondary-text sm:text-lg">
                {industry.description}
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}

export default function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailPageFallback />}>
      <IndustryDetail params={params} />
    </Suspense>
  );
}
