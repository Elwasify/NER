const CONTRIBUTORS = [
  { name: "Abdallah Elwasify", url: "https://github.com/Elwasify" },
  { name: "Amr Mohamed", url: "https://github.com/amr332723" },
  { name: "Ahmed Yosry", url: "https://github.com/ahmedYousry730" },
  { name: "Abdallah Mohamed", url: "https://github.com/ABOD2005a" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-800/70 bg-black/75">
      <div className="mx-auto max-w-6xl px-3 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-x-1.5 text-center sm:gap-x-3 lg:gap-x-8">
          <span className="shrink-0 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.08em] text-[#C7AE6A] min-[400px]:text-[11px] min-[400px]:tracking-[0.12em] sm:text-xs sm:tracking-[0.18em]">
            Project contributors
          </span>
          <div className="grid grid-cols-2 items-center justify-items-center gap-x-2 gap-y-1 lg:flex lg:flex-nowrap lg:gap-x-8">
            {CONTRIBUTORS.map((person) => (
              <a
                key={person.url}
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap py-0.5 text-[10px] font-medium leading-5 text-zinc-300 transition-colors duration-200 hover:text-[#C7AE6A] active:text-[#C7AE6A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AE6A] min-[400px]:text-[11px] lg:py-2 lg:text-sm"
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
