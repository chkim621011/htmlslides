import { Suspense } from "react";
import { Player } from "../../components/Player";

export default function PlayPage() {
  return (
    <Suspense fallback={<main className="home"><p>正在打开</p></main>}>
      <Player />
    </Suspense>
  );
}
