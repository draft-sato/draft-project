import Image from "next/image";
import { formatDate } from "@/app/_libs/utils";

type Props = {
  date: string;
};

export default function Date({ date }: Props) {
  return (
    <span className="data flex items-center gap-1">
      <Image src="/clock.svg" alt="" width={16} height={16} loading="eager" />
      {formatDate(date, "YYYY/MM/DD")}
    </span>
  );
}
