import Image from "next/image";
import Link from "next/link";
import Date from "@/app/_components/Date";

type News = {
  id: string;
  title: string;
  category: {
    name: string;
  };
  publishedAt: string;
  createdAt: string;
};

type Props = {
  news: News[];
};

export default function NewsList({ news }: Props) {
  if (news.length === 0) {
    return <p>記事はありません</p>;
  }
  return (
    <ul className="w-[80%] max-w-[700px] mx-auto">
      {news.map((article) => (
        <li
          key={article.id}
          className="mbs-[2em] bg-white/50 p-4 rounded-lg shadow-md backdrop-blur-md hover:scale-[1.02] transition-transform"
        >
          <Link href={`/news/${article.id}`} className="flex">
            <Image
              className="w-2/5"
              src="/no-image.png"
              alt="No image"
              width={1200}
              height={630}
            />
            <dl className="w-3/5 ms-[1em]">
              <dt className="">{article.title}</dt>
              <dd className="">
                <span className="tag">{article.category.name}</span>
                <Date date={article.publishedAt ?? article.createdAt} />
              </dd>
            </dl>
          </Link>
        </li>
      ))}
    </ul>
  );
}
