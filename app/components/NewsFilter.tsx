"use client";

import {useRouter} from "next/navigation";
import {startTransition, useOptimistic, useState} from "react";
import {
  cleanQuery,
  getNewsHref,
  hasNewsFilter,
  MAX_QUERY_LENGTH,
  type NewsFilterValues,
} from "../lajme/news-filter";

const months = [
  "Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor",
  "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor",
];

const dayOptions = Array.from({length: 31}, (_, index) => ({
  value: index + 1,
  label: String(index + 1),
}));
const monthOptions = months.map((label, index) => ({value: index + 1, label}));

/** Date selects and a text search that filter the news list through the URL. */
export default function NewsFilter({
  selected,
  years,
}: {
  selected: NewsFilterValues;
  years: number[];
}) {
  const router = useRouter();
  // Keeps a quick second choice from dropping the first while the list loads.
  const [current, setCurrent] = useOptimistic(selected);

  const [text, setText] = useState(selected.query ?? "");
  const [appliedQuery, setAppliedQuery] = useState(selected.query);

  // Follow the URL when it changes, for example with the Back button.
  if (appliedQuery !== selected.query) {
    setAppliedQuery(selected.query);
    setText(selected.query ?? "");
  }

  function apply(next: NewsFilterValues) {
    startTransition(() => {
      setCurrent(next);
      router.push(getNewsHref(next), {scroll: false});
    });
  }

  const fields = [
    {key: "day", label: "Data", options: dayOptions},
    {key: "month", label: "Muaji", options: monthOptions},
    {
      key: "year",
      label: "Viti",
      options: years.map((year) => ({value: year, label: String(year)})),
    },
  ] as const;

  return (
    <form
      role="search"
      aria-label="Filtro lajmet"
      onSubmit={(event) => {
        event.preventDefault();
        apply({...current, query: cleanQuery(text)});
      }}
      className="mb-4 flex flex-wrap items-center gap-3 sm:gap-x-6"
    >
      {fields.map(({key, label, options}) => (
        <div key={key} className="relative min-w-0 flex-1 sm:w-40 sm:flex-none">
          <select
            aria-label={label}
            value={current[key] ?? ""}
            onChange={(event) =>
              apply({
                ...current,
                query: cleanQuery(text),
                [key]: Number(event.target.value) || undefined,
              })
            }
            className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-neutral-300 bg-white pl-3 pr-8 text-base text-neutral-950 sm:pl-4 sm:pr-10"
          >
            <option value="">{label}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 sm:right-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      ))}

      <div className="flex h-12 min-w-0 basis-full items-center rounded-lg border border-neutral-300 bg-white focus-within:border-neutral-500 lg:flex-1 lg:basis-0">
        <input
          type="search"
          value={text}
          maxLength={MAX_QUERY_LENGTH}
          onChange={(event) => {
            setText(event.target.value);
            if (!event.target.value && current.query) {
              apply({...current, query: undefined});
            }
          }}
          placeholder="Kërko në titull ose përmbajtje"
          aria-label="Kërko në titull ose përmbajtje"
          className="h-full min-w-0 flex-1 bg-transparent pl-4 text-base text-neutral-950 outline-none placeholder:text-neutral-500"
        />
        <button
          type="submit"
          aria-label="Kërko"
          className="flex h-full w-12 shrink-0 cursor-pointer items-center justify-center text-neutral-500 transition hover:text-lime-700 dark:hover:text-lime-400"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </button>
      </div>

      {hasNewsFilter(current) && (
        <button
          type="button"
          onClick={() => {
            setText("");
            apply({});
          }}
          className="basis-full cursor-pointer text-left text-sm font-medium underline underline-offset-4 transition hover:text-lime-700 dark:hover:text-lime-400 lg:basis-auto"
        >
          Pastro filtrin
        </button>
      )}
    </form>
  );
}
