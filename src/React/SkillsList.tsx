import { useState } from "react";

type IconKey = "clients" | "seo" | "ai" | "finance";

interface SkillCategory {
  category: string;
  icon: IconKey;
  items: readonly string[];
}

interface Props {
  skills: readonly SkillCategory[];
}

const CategoryIcons: Record<IconKey, React.ReactNode> = {
  clients: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  seo: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M8 11h6" />
    </svg>
  ),
  ai: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3" />
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 12h4" />
    </svg>
  ),
  finance: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  ),
};

const SkillsList = ({ skills }: Props) => {
  // First category is expanded by default so key expertise is visible without JS.
  const [openItem, setOpenItem] = useState<string | null>(
    skills[0]?.category ?? null,
  );

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9 w-full lg:w-auto">
      <h2 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do?
      </h2>
      <ul className="space-y-4 mt-4 text-lg">
        {skills.map(({ category, icon, items }) => {
          const isOpen = openItem === category;
          const panelId = `skills-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <li key={category} className="w-full">
              <div className="md:w-[400px] w-full bg-[#1414149c] rounded-2xl text-left hover:bg-opacity-80 transition-all border border-[var(--white-icon-tr)] overflow-hidden">
                <h3 className="text-lg font-normal">
                  <button
                    type="button"
                    onClick={() => toggleItem(category)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex items-center gap-3 p-4 w-full cursor-pointer text-left"
                  >
                    {CategoryIcons[icon]}
                    <span className="flex items-center gap-2 flex-grow justify-between min-w-0">
                      <span className="block truncate text-[var(--white)] text-lg">
                        {category}
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className={`w-6 h-6 text-[var(--white)] transform transition-transform flex-shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`transition-all duration-300 px-4 ${
                    isOpen
                      ? "max-h-[500px] pb-4 opacity-100"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  <ul className="space-y-2 text-[var(--white-icon)] text-sm">
                    {items.map((item) => (
                      <li key={item} className="flex items-start">
                        <span className="pl-1 text-[var(--sec)]" aria-hidden="true">
                          •
                        </span>
                        <span className="pl-3">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SkillsList;
