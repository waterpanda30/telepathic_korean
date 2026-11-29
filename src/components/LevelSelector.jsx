import React from "react";

const LevelSelector = ({ selectLevel, setSelectLevel }) => {
  

  return (
    <div className="w-full flex flex-wrap items-center gap-2 px-2 py-4 bg-[#F8F4EC] border-b border-[#D9CBB8] lg:flex-nowrap lg:gap-5 lg:px-8">
      <p className="shrink-0 text-xs font-bold tracking-wider text-[#827F73] sm:text-sm lg:text-xl">
        MY LEVEL
      </p>

      <ul className="flex min-w-0 justify-between flex-1 gap-1 overflow-x-auto rounded-xl border border-[#E2DACE] bg-white p-1 shadow-sm sm:gap-1 sm:p-2 lg:flex-none">
        <li className="shrink-0">
          <button
            onClick={() => setSelectLevel("Lower-Beginner")}
            className={
              selectLevel === "Lower-Beginner"
                ? "whitespace-nowrap rounded-lg bg-[#3C2A1E] px-2 py-2 text-[10px] text-[#F8E9D1] font-semibold transition-colors cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:text-base"
                : "whitespace-nowrap rounded-lg px-2 py-2 text-[#665a4d] text-[10px] transition-colors hover:bg-[#F4EDE2] cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:py-3 lg:text-base"
            }
          >
            Lower-Beginner
          </button>
        </li>
        <li className="shrink-0">
          <button onClick={() => setSelectLevel("Beginner")}
            className={
              selectLevel === "Beginner" 
              ? "whitespace-nowrap rounded-lg bg-[#3C2A1E] px-2 py-2 text-[10px] text-[#F8E9D1] font-semibold transition-colors cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:text-base"
                : "whitespace-nowrap rounded-lg px-2 py-2 text-[#665a4d] text-[10px] transition-colors hover:bg-[#F4EDE2] cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:py-3 lg:text-base"
            }>
            Beginner</button>
        </li>
        <li className="shrink-0">
          <button onClick={() => setSelectLevel("Intermediate")}
            className={
              selectLevel === "Intermediate" ? 
              "whitespace-nowrap rounded-lg bg-[#3C2A1E] px-2 py-2 text-[10px] text-[#F8E9D1] font-semibold transition-colors cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:text-base"
                : "whitespace-nowrap rounded-lg px-2 py-2 text-[#665a4d] text-[10px] transition-colors hover:bg-[#F4EDE2] cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:py-3 lg:text-base"
            }>
            Intermediate
          </button>
        </li>
        <li className="shrink-0">
          <button onClick={() => setSelectLevel("Advanced")}
            className={
              selectLevel === "Advanced" ? "whitespace-nowrap rounded-lg bg-[#3C2A1E] px-2 py-2 text-[10px] text-[#F8E9D1] font-semibold transition-colors cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:text-base"
                : "whitespace-nowrap rounded-lg px-2 py-2 text-[#665a4d] text-[10px] transition-colors hover:bg-[#F4EDE2] cursor-pointer sm:px-3 sm:text-sm lg:px-4 lg:py-3 lg:text-base"
            }>
              Advanced</button>
        </li>
      </ul>
      {/* dividers */}
      <div className="hidden h-10 w-px shrink-0 bg-[#D9CBB8] lg:block"></div>
      {/* Search Bar */}
      <div className="relative min-w-0 w-full basis-full lg:w-auto lg:basis-auto lg:flex-1">
        <i className="bx bx-search absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#652b05] sm:left-3 sm:text-lg lg:left-4 lg:text-xl"></i>
        <input type="text" placeholder="search any vocab eg:kitchen, animals etc" className="block w-full min-w-0 py-2 pl-9 pr-3 text-xs outline-none transitions-colors rounded-xl border-2 border-[#a17c63] bg-white focus:bg-[#a4978d] focus:outline-[#b75513] sm:pl-9 sm:pr-2 sm:text-sm lg:py-3 lg:pl-12 lg:pr-4 lg:text-lg"/>
      </div>
    </div>
  );
};

export default LevelSelector;
