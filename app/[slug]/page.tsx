import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cookieName, isAuthorized } from "@/lib/auth";
import { getGallery } from "@/lib/galleries";
import { t } from "@/lib/i18n";
import Gate from "./Gate";
import Gallery from "./Gallery";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGallery((await params).slug);
  return { title: g ? `${g.client} · ${t(g.lang).privateGallery} · Andrea Capitanacci` : "Andrea Capitanacci" };
}

export default async function GalleryPage({ params }: Props) {
  const { slug } = await params;
  const gallery = getGallery(slug);
  if (!gallery) notFound();

  const jar = await cookies();
  const authorized = await isAuthorized(slug, gallery.passwordEnv, jar.get(cookieName(slug))?.value);

  if (!authorized) return <Gate slug={slug} client={gallery.client} lang={gallery.lang} />;
  return <Gallery gallery={gallery} />;
}
