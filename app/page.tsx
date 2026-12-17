import { FourthTask } from "./components/fourth-task/fourthTask";
import { Closure } from "./components/javascript/closure";
import { Debounce } from "./components/javascript/debounce";
import { EventLoop } from "./components/javascript/eventLoop";
import { ImmutableExample } from "./components/javascript/immutableUpdate";
import { PromiseAllSettled } from "./components/javascript/promiseAllSettled";
import { AfterCounter } from "./components/third-task/after";
import { BeforeCounter } from "./components/third-task/before";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 bg-zinc-100 min-h-screen items-start px-[8%] py-[5%]">
      <ImmutableExample />
      <Debounce />
      <PromiseAllSettled />
      <EventLoop />
      <Closure />
      <FourthTask />
      <BeforeCounter />
      <AfterCounter />
    </div>
  );
}
