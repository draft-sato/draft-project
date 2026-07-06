import Image from "next/image";
import { getNewsList } from "@/app/_libs/microcms";
import { TOP_NEWS_LIMIT } from "@/app/_constants";
import NewsList from "@/app/_components/NewsList";

export default async function Home() {
  const data = await getNewsList({
    limit: TOP_NEWS_LIMIT,
  });

  return (
    <>
      <section className="relative min-h-screen overflow-hidden">
        {/* PC画像 */}
        <Image
          src="/KV-PC.jpg"
          alt="KV"
          fill
          priority
          className="hidden md:block object-cover"
        />

        {/* SP画像 */}
        <Image
          src="/KV-SP.jpg"
          alt="KV"
          fill
          priority
          className="block md:hidden object-cover"
        />

        {/* 黒いオーバーレイ（文字を見やすくする） */}
        <div className="absolute inset-0 bg-black/30" />

        {/* テキスト */}
        <div className="relative z-10 flex min-h-screen items-center">
          <div className="px-8 md:px-16">
            <h1 className="text-5xl font-bold text-white/70 drop-shadow-lg md:text-7xl">
              ここに大きなタイトル
            </h1>

            <p className="mt-6 text-lg text-white/60 md:text-2xl">
              ここにメッセージ
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="w-[60%] mx-auto rounded-xl bg-blue-50 p-8 shadow-lg backdrop-blur-md mx-9">
          <h2 className="text-2xl font-bold ps-4">Topic</h2>
          <NewsList news={data.contents} />
        </div>
      </section>
    </>
  );
}
