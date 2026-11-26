import { Library } from "../components/Library";
import { listThemes } from "../lib/registry";

export default async function Home() {
  const themes = await listThemes();
  return <Library themes={themes} />;
}
