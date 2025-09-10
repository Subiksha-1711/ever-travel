import BottomNav from "./BottomNav";
import ChatbotWidget from "./ChatbotWidget";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-quba flex items-center justify-center text-white font-bold">Q</div>
          <h1 className="text-xl font-semibold">QUBA</h1>
        </div>
        <div className="text-sm text-gray-500">Current Location</div>
      </header>

      <main className="flex-1 p-4">{children}</main>

      <ChatbotWidget />
      <BottomNav />
    </div>
  );
}
