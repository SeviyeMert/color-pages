import Link from "next/link";
import colors from "../data/colors.json";

export default function Home() {
  return (
    <div>
      <h1>Renk Listesi</h1>
      {colors.map((color) => (
        <div key={color.name} className="no-underline">
          <Link href={`/${color.name}`}>{color.name}</Link>
        </div>
      ))}
    </div>
  );
}
