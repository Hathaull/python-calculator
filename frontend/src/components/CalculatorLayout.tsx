import { Outlet } from "react-router";
import { useState } from "react";

function CalculatorLayout() {
  const [toggle, setToggle] = useState(false);

  return (
    <div className={`flex flex-col gap-2 bg-[#091612] p-6 rounded-xl border-3 transition-[width] duration-300 ease-in-out border-green-400 min-h-[633px] ${toggle ? "w-[760px]" : "w-[480px]"}`}>
      <Outlet context={{ toggle, setToggle }}/>
    </div>
  );
}

export default CalculatorLayout;