import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/config/site";
import { getInstituteInfo } from "@/lib/data";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const institute = await getInstituteInfo();

  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer
        instituteName={institute?.name ?? siteConfig.name}
        address={institute?.address}
        phone={institute?.phone}
        email={institute?.email}
      />
    </div>
  );
}
