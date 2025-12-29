import colors from "../data/colors.json";
import { useRouter } from "next/router";

export async function getStaticPaths() {
  const paths = colors.map((color) => ({
    params: { color: color.name },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const colorData = colors.find((color) => color.name === params.color);
  return { props: { colorData } };
}

export default function ColorPage({ colorData }) {
  const router = useRouter();

  return (
    <div
      className="color-page"
      style={{ backgroundColor: colorData.hex }}
      onClick={() => router.push("/")}
    >
      <h1>{colorData.name}</h1>
    </div>
  );
}
