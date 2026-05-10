import Image, { type ImageProps } from "next/image";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";

type Props = Omit<ImageProps, "src"> & {
  srcLight: string;
  srcDark: string;
};

const ThemeImage = (props: Props) => {
  const { srcLight, srcDark, ...rest } = props;

  return (
    <>
      <Image {...rest} src={srcLight} className="imgLight" />
      <Image {...rest} src={srcDark} className="imgDark" />
    </>
  );
};

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className="text-blue-500 font-bold text-3xl">Hello World</h1>
      <div className="flex gap-4">
       
        <Button variant="default">Shadcn Button</Button>
      </div>
    </div>
  );
}
