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
        <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-3 lg:gap-8">
          <span className="shrink-0 whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] text-[#C7AE6A] sm:text-xs">
            Project contributors
          </span>
          <div className="flex flex-col items-center gap-1 sm:grid sm:grid-cols-2 sm:justify-items-center sm:gap-x-4 lg:flex lg:flex-row lg:flex-nowrap lg:gap-x-8">
            {CONTRIBUTORS.map((person) => (
              <a
                key={person.url}
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap py-0.5 text-sm font-medium leading-5 text-zinc-300 transition-colors duration-200 hover:text-[#C7AE6A] active:text-[#C7AE6A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AE6A] sm:text-xs lg:py-2 lg:text-sm"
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