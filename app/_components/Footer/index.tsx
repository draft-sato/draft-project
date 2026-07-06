export default function Footer() {
  return (
    <footer className="bg-olive-900">
      <nav className="w-[75%] mx-auto">
        <ul className="w-full flex justify-center items-center text-white">
          <li className="w-1/3 text-center">
            <a href="#">ニュース</a>
          </li>
          <li className="w-1/3 text-center">
            <a href="#">メンバー</a>
          </li>
          <li className="w-1/3 text-center">
            <a href="#">問い合わせ</a>
          </li>
        </ul>
      </nav>
      <p className="">©︎ japan-j All Rights Reserved 2024</p>
    </footer>
  );
}
