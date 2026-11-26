import { notFound } from "next/navigation";
import { Shell } from "../../../components/Shell";
import { loadDeck, themeIds } from "../../../lib/registry";

export function generateStaticParams() {
  return themeIds.map((theme) => ({ theme }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ theme: string }> }) {
  const { theme } = await params;
  try {
    const deck = await loadDeck(theme);
    return { title: deck.title };
  } catch {
    return { title: "未知主题" };
  }
}

export default async function ThemePage({ params }: { params: Promise<{ theme: string }> }) {
  const { theme } = await params;
  try {
    const deck = await loadDeck(theme);
    return <Shell deck={deck} />;
  } catch {
    notFound();
  }
}
