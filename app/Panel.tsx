import { useRef, useEffect, useState } from "react";
import { screens, type Fields } from "./model";
import { exportRecords } from "./mock";
export type DialogState = { title: string; body: string; items: Fields };
export function Panel({
  state,
  close,
  choose,
  save,
  section,
  filter,
}: {
  state: DialogState;
  close: () => void;
  choose: (id: string) => void;
  save: (patch: Fields) => void;
  section: string;
  filter: (s: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const { title, items, body } = state;
  function visit(id: string) {
    close();
    choose(id);
  }
  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="dialog-title">
      <div className="flex items-center justify-between">
        <h2 id="dialog-title" className="text-2xl font-bold">
          {title}
        </h2>
        <button onClick={close} aria-label="Close">
          ✕
        </button>
      </div>
      {body && <p className="my-4 text-muted">{body}</p>}
      {Object.entries(items).map(([key, id]) => (
        <button key={key} onClick={() => visit(id)}>
          {key}
        </button>
      ))}
      {title === "Screen index" && (
        <>
          <input
            type="search"
            placeholder="Search portal, screen or node ID"
            aria-label="Search screens"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {Array.from(screens.values())
            .filter((s) =>
              [s.id, s.title, s.section, s.group]
                .join(" ")
                .toLowerCase()
                .includes(query.toLowerCase()),
            )
            .map((s) => (
              <button
                className="block w-full text-left"
                key={s.id}
                onClick={() => visit(s.id)}
              >
                <span className="text-xs block text-muted">
                  {s.group} · {s.section} · {s.id}
                  {s.hidden ? " · hidden reference" : ""}
                </span>
                {s.title}
                {s.id === "588:309" ? " · Help and Support" : ""}
              </button>
            ))}
        </>
      )}
      {title === "Reset demo" && (
        <>
          <p>Clear Clubify’s local demo changes on this browser?</p>
          <button
            onClick={() => {
              localStorage.removeItem("clubify-demo");
              localStorage.removeItem("clubify-email");
              history.replaceState(null, "", location.pathname);
              location.reload();
            }}
          >
            Reset demo
          </button>
        </>
      )}
      {title === "Request changes" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) {
              save({
                reason: query,
                decision: "Changes Required",
                status: "Changes Required",
              });
              visit("624:1356");
            }
          }}
        >
          <textarea
            required
            value={query}
            placeholder="Reason for the committee"
            onChange={(e) => setQuery(e.target.value)}
          />
          <button>Confirm request</button>
        </form>
      )}
      {title === "Date filter" && (
        <>
          <input
            type="date"
            aria-label="Event date"
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={() => {
              save({ date: query });
              close();
            }}
          >
            Apply
          </button>
          <button
            onClick={() => {
              save({ date: "" });
              close();
            }}
          >
            Any date
          </button>
        </>
      )}
      {title === "Sort control" &&
        ["Date: soonest first", "Date: latest first"].map((x) => (
          <button
            key={x}
            onClick={() => {
              save({ sort: x });
              close();
            }}
          >
            {x}
          </button>
        ))}
      {title === "Language" && (
        <p>English is the available language for this demo.</p>
      )}
      {title === "All publishers" &&
        [
          "All",
          "Sunway Business Investment Society",
          "Sunway Photography Club",
        ].map((x) => (
          <button
            key={x}
            onClick={() => {
              filter(x);
              close();
            }}
          >
            {x}
          </button>
        ))}
      {title === "Registration filter" &&
        ["All", "Registered", "Cancelled"].map((x) => (
          <button
            key={x}
            onClick={() => {
              filter(x);
              close();
            }}
          >
            {x}
          </button>
        ))}
      {title === "Export CSV" && (
        <>
          <p>Download the matching sample records in the demo table.</p>
          <button
            onClick={async () => {
              const response = await fetch("/screens/508-11600.json");
              exportRecords(
                await response.json(),
                body,
                JSON.parse(localStorage.getItem("clubify-demo") || "{}")
                  .finance,
              );
              close();
            }}
          >
            Download CSV
          </button>
        </>
      )}
      <span hidden>{section}</span>
    </dialog>
  );
}
