import Button from "./components/Button";

export default function Home() {
  return (
    <div className="bg-neutral-200 w-[65vw] h-[calc(100vh-20px)] rounded-2xl shadow-2xl">
      <div className="m-10 w-[20vw] h-[7vh] bg-neutral-100 rounded-2xl shadow-2xl flex items-center justify-content">
      </div>
      <div className="flex justify-center m-2">
        <input type="text" className="w-[calc(100%-20px)] h-[5vh] bg-neutral-100 rounded-2xl shadow-2xl"></input>
        <div className="w-[calc(100%-20px)] h-[5vh] bg-neutral-100 rounded-2xl shadow-2xl">Test</div>
      </div>
    </div>
  );
}
