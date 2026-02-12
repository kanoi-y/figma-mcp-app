import NavBar from "@/components/NavBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="pt-[79px]">
        {/* pt-[79px] because height of navbar is ~59px + 10px*2 = 79px */}
        <div className="mx-auto max-w-[1440px] px-[25px] py-20">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome to our Software House
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Figma design implementation example.
          </p>
        </div>
      </main>
    </div>
  );
}
