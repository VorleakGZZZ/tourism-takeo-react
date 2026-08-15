import { asset } from "../lib/assetPath";
export default function LeafDecor() {
  return (
    <>
      <img
        src={asset("assets/leaf-vine.png")}
        alt=""
        className="absolute top-0 -left-20 w-64 md:w-96 opacity-70 pointer-events-none select-none -scale-x-100 -rotate-12 z-0"
      />
      <img
        src={asset("assets/leaf-vine.png")}
        alt=""
        className="absolute bottom-0 -right-20 w-64 md:w-96 opacity-70 pointer-events-none select-none rotate-12 z-0"
      />
    </>
  );
}
