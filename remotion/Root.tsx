import { Composition } from "remotion";
import { Intro } from "../themes/demo/scenes/Intro";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={90}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{ title: "把它做出来" }}
      />
    </>
  );
};
