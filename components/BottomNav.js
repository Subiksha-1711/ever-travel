import Link from "next/link";
export default function BottomNav(){
  return (
    <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white w-11/12 max-w-3xl rounded-2xl shadow-lg p-2 flex justify-between">
      <Link href="/"><a className="text-center">Home</a></Link>
      <Link href="/explore"><a className="text-center">Explore</a></Link>
      <Link href="/guide"><a className="text-center">Guide</a></Link>
      <Link href="/profile"><a className="text-center">Profile</a></Link>
    </nav>
  );
}
