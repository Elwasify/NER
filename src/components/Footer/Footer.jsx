const CONTRIBUTORS = [
  { name: "Abdallah Elwasify", url: "https://github.com/Elwasify" },
  { name: "Amr Mohamed", url: "https://github.com/amr332723" },
  { name: "Ahmed Yosry", url: "https://github.com/ahmedYousry730" },
  { name: "Abdallah Mohamed", url: "https://github.com/ABOD2005a" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-800/70 bg-black/75">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4 lg:gap-8">
          <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C7AE6A] sm:text-xs sm:tracking-[0.18em]">
            Project contributors
          </span>
          <div className="grid w-full grid-cols-2 justify-items-center gap-x-2 gap-y-0.5 sm:w-auto sm:grid-cols-2 sm:gap-x-5 sm:gap-y-1 lg:flex lg:flex-row lg:flex-nowrap lg:gap-x-8">
            {CONTRIBUTORS.map((person) => (
              <a
                key={person.url}
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="block min-h-11 w-full py-2.5 text-sm font-medium leading-5 text-zinc-300 transition-colors duration-200 hover:text-[#C7AE6A] active:text-[#C7AE6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7AE6A] sm:min-h-0 sm:w-auto sm:py-1 sm:text-xs lg:py-2 lg:text-sm"
              >
                {person.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}