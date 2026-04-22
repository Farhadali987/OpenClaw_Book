import { chapters } from "@/data/chapters";
import ChapterClient from "./ChapterClient";

export function generateStaticParams() {
  return chapters.map((ch) => ({ id: String(ch.id) }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ChapterClient id={parseInt(id, 10)} />;
}
