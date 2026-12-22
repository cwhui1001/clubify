"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Layer, type View } from "./Scene";
import {
  auth,
  current,
  fieldsFor,
  href,
  label,
  layers,
  ratings,
  readStore,
  screens,
  start,
  portalLinks,
  type Fields,
  type Scene,
} from "./model";
import portal from "../public/screens/754-1010.json";
import { Panel, type DialogState } from "./Panel";
import {
  decisions,
  destination,
  filterCards,
  savedForm,
  substitutions,
  validate,
} from "./mock";

const first = portal as Scene;
function go(id: string) {
  if (screens.has(id)) location.hash = href(id);
}

export default function Home() {
  const [scene, setScene] = useState(first);
  const [fault, setFault] = useState("");
  useEffect(() => {
    let active = true;
    async function load() {
      const id = current();
      try {
        const fetchScreen = (key: string): Promise<Scene> =>
          fetch("/screens/" + key.replace(":", "-") + ".json").then((r) =>
            r.json(),
          );
        const next = id === start ? first : await fetchScreen(id);
        const base: Fields = {
          "479:468": "220:1048",
          "483:881": "220:1048",
          "504:43": "220:8448",
          "504:108": "220:11678",
        };
        if (base[id] && next.children) {
          // Keep the tutorial on top of the same live portal components.
          const content = await fetchScreen(base[id]);
          next.children[0] = {
            ...content,
            css: next.children[0].css + " bg-canvas",
            name: "Tutorial context",
          };
        }
        if (active && current() === id) {
          setScene(next);
          setFault("");
          window.scrollTo(0, 0);
          document.title = screens.get(id)?.title + " · Clubify";
        }
      } catch {
        if (active) setFault("Could not open this screen. Please refresh.");
      }
    }
    load();
    window.addEventListener("hashchange", load);
    return () => {
      active = false;
      window.removeEventListener("hashchange", load);
    };
  }, []);
  return (
    <>
      {fault && <p role="alert">{fault}</p>}
      <Screen key={scene.id} root={scene} />
    </>
  );
}

function Screen({ root }: { root: Scene }) {
  const id = root.id!;
  const { height, group, section } = screens.get(id)!;
  const [width, setWidth] = useState(1440);
  const [menu, setMenu] = useState(false);
  const [data, setData] = useState<Fields>(() =>
    typeof window === "undefined" ? {} : readStore(),
  );
  const [password, setPassword] = useState(false);
  const [active, setActive] = useState("");
  const [panel, setPanel] = useState<DialogState>();
  const [message, setMessage] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const pdf = useRef(false);
  const fields = useMemo(() => fieldsFor(root, id), [root, id]);
  const defaults: Fields = {
    ...Object.fromEntries(Array.from(fields.values(), (f) => [f.key, f.value])),
    ...savedForm(id, data),
  };
  if (id === "508:9900" && data.status === "Approved" && !data.event) {
    const submission = savedForm("508:8106", data);
    for (const k of Object.keys(defaults))
      if (submission[k]) defaults[k] = submission[k];
    if (submission["Expected participants"])
      defaults.Capacity = submission["Expected participants"];
  }
  const {
    register,
    getValues,
    setValue,
    formState: { isDirty },
  } = useForm<Fields>({ defaultValues: defaults });
  const flow = auth.find((a) => a.slice(0, 4).includes(id));
  const [review, setReview] = useState(false);
  const save = (patch: Fields) => {
    const next = { ...readStore(), ...patch };
    localStorage.setItem("clubify-demo", JSON.stringify(next));
    setData(next);
  };
  function open(title: string, body = "", items: Fields = {}) {
    setPanel({ title, body, items });
  }
  useEffect(() => {
    const resize = () => {
      setWidth(document.documentElement.clientWidth);
      setReview(location.search.includes("preview"));
    };
    if (flow && id === flow[0] && localStorage.getItem("clubify-email")) {
      setValue("Email address", localStorage.getItem("clubify-email")!);
      setValue("Remember", "yes");
    }
    const key = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        open("Screen index");
      }
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) {
        const dst = layers(root).find(
          (n) =>
            n.escape ||
            (/^(Cancel|Keep Registration|Keep editing|Keep registration)$/.test(
              label(n),
            ) &&
              n.to),
        )?.to;
        if (dst) go(dst);
      }
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", key);
    const timer = layers(root).find((n) => n.delay && n.to);
    const timeout =
      timer && !review
        ? setTimeout(() => go(flow?.[4] || timer.to!), timer.delay! * 1000)
        : undefined;
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key);
    };
  }, [root, flow, review, id, setValue]);
  function upload(f: File, isPDF: boolean) {
    if (
      !(isPDF ? /\.pdf$/i : /\.(jpe?g|png)$/i).test(f.name) ||
      f.size > (isPDF ? 10 : 5) * 1024 * 1024
    ) {
      setMessage(
        isPDF ? "Choose a PDF up to 10 MB." : "Choose a PNG or JPG up to 5 MB.",
      );
      return;
    }
    save({ [isPDF ? "pdf" : "poster"]: f.name });
    setMessage(f.name + " selected");
    if (!isPDF) {
      if (id === "508:8106") fillProposal();
      else go(id === "508:6670" ? "508:6717" : "508:9591");
    }
  }
  function fillProposal() {
    const example = [
      "The Finance Exchange 2026",
      "Finance",
      "An afternoon of industry insights and student networking.",
      "Career & Networking",
      "20 Nov 2026",
      "120",
      "2:00 PM",
      "5:00 PM",
      "JC Hall, Sunway University",
      "18 Nov 2026",
    ];
    Object.keys(defaults).forEach((key, i) => setValue(key, example[i] || ""));
  }
  function change(key: string, value: string) {
    if (message) setMessage("");
    if (key === "Search") setActive(value);
  }
  function run(node: Scene, text: string, to?: string) {
    const v = getValues();
    const name = node.name || "";
    if (text === "Show password" || name === "Show or hide password") {
      setPassword(!password);
      return;
    }
    if (text === "Forgot password?") {
      open(
        "Forgot password?",
        "This demo accepts any valid email and a password of at least 8 characters. No recovery email will be sent.",
      );
      return;
    }
    if (text === "Log In" && flow) {
      if (
        !z.email().safeParse(v["Email address"]).success ||
        !z.string().min(8).safeParse(v.Password).success
      ) {
        if (id === flow[1])
          setMessage("Enter a valid email and at least 8 password characters.");
        else go(flow[1]);
        return;
      }
      if (v.Remember) localStorage.setItem("clubify-email", v["Email address"]);
      else localStorage.removeItem("clubify-email");
      go(flow[3]);
      return;
    }
    if (text === "Sign out" && to !== "624:3998") {
      go(start);
      return;
    }
    if (
      name === "Document upload" ||
      name === "Choose / replace poster" ||
      name === "Choose poster"
    ) {
      pdf.current = text.includes("PDF");
      if (file.current) {
        file.current.accept = pdf.current ? ".pdf" : ".jpg,.jpeg,.png";
        file.current.click();
      }
      return;
    }
    if (text === "Search") {
      const q = v.Search?.trim().toLowerCase() || "";
      if (section.includes("Announcements")) {
        setActive(q);
        return;
      }
      if (group === "student") {
        if (!q || q === "pickleball") {
          go(q ? "220:1488" : "220:1421");
          return;
        }
        const cards = filterCards(root, q, data);
        if (!cards.length) go("220:2238");
        else if (cards.length === 1) {
          const link = layers(cards[0]).find(
            (c) => label(c) === "View Details" && c.to,
          );
          if (link?.to) go(destination(id, link.to, data));
        } else setActive(q);
        return;
      }
      if (group === "admin" && q) {
        setActive(q);
        return;
      }
      if (!to) {
        setActive(q);
        return;
      }
    }
    if (name === "Help link" && !to) {
      open("Help & support", "Choose an area to explore.", {
        "Workflow guide": "508:7179",
        "Event proposals": "508:7257",
        Participants: "508:11391",
      });
      return;
    }
    if (text === "Request changes") {
      open("Request changes", "Provide feedback for the committee.");
      return;
    }
    if (text === "New proposal") {
      save({ proposal: "", pdf: "", poster: "" });
      go("508:8106");
      return;
    }
    if (text === "Cancel" && group === "committee" && isDirty && to) {
      open("Discard changes?", "Your unsaved edits will be lost.", {
        "Discard changes": to,
      });
      return;
    }
    if (text === "New announcement") {
      save({ notice: "" });
      go("508:12141");
      return;
    }
    if (text === "Clear filters" || text === "Clear search") {
      setActive("");
      setValue("Search", "");
      save({ date: "" });
    }
    if (text === "Use sample reason") {
      save({
        rejection: "",
        reason:
          "Please add a named safety lead and an evacuation plan for JC Hall.",
      });
      go("624:1734");
      return;
    }
    if (text === "Review decision") {
      const reason = v["Reason for the committee"]?.trim();
      save({ rejection: JSON.stringify(v), reason: reason || "" });
      to = reason ? "624:1816" : "624:1650";
    }
    if (decisions[text])
      save({
        decision: decisions[text],
        status: decisions[text],
        revision: data.submitted || "",
      });
    if (text === "Publish" && group === "admin") {
      save({ announcement: JSON.stringify(v) });
      to = v.Title?.trim() && v.Content?.trim() ? "624:3649" : "624:3535";
    }
    if (text === "Confirm publish") save({ adminPublished: "yes" });
    if (text === "Confirm Publish") save({ clubPublished: "yes" });
    if (id === "508:12141" && /Review & publish|Save draft/.test(text)) {
      if (text !== "Save draft" && validate(v)) {
        setMessage(validate(v));
        return;
      }
      save({ notice: JSON.stringify(v) });
    }
    if (name === "star" && to) save({ feedbackDraft: v.Comment || "" });
    if (text === "Submit Feedback") {
      const rating =
        ratings.indexOf(id) + 1 ||
        (id === "220:9747" ? 1 : id === "220:9029" ? 4 : 0);
      if (rating) save({ rating: String(rating), comment: v.Comment || "" });
      to = rating ? "220:9155" : "220:8777";
    }
    if (id === "220:11827") save({ read: "220:11892" });
    if (id === "220:12041") save({ read: "224:14435" });
    if (to === "220:4564" && /confirm registration/i.test(text))
      save({ finance: "yes" });
    if (to === "220:3125" && /confirm registration/i.test(text))
      save({ pickle: "yes" });
    if (to === "220:5238") save({ finance: "no" });
    if (to === "220:3710") save({ pickle: "no" });
    if (to === "220:7948") save({ workshop: "no" });
    if (to === "220:8265") save({ photo: "no" });
    if (/^save changes$/i.test(text) || text === "Review changes") {
      const error = validate(v);
      if (error) {
        if (group === "student" && id !== "220:12914") {
          save({ studentDraft: JSON.stringify(v) });
          go("220:12914");
        } else if (
          group === "admin" &&
          id !== "624:3882" &&
          text !== "Review changes"
        ) {
          save({ adminDraft: JSON.stringify(v) });
          go("624:3882");
        } else setMessage(error);
        return;
      }
      const key =
        group === "student"
          ? "student"
          : group === "admin"
            ? text === "Review changes"
              ? "clubAdminDraft"
              : "admin"
            : id === "508:10837"
              ? "event"
              : "club";
      save({ [key]: JSON.stringify(v) });
      if (group === "student") to = "220:13152";
      if (key === "admin") to = "624:3940";
    }
    if (text === "Confirm save")
      save({ clubAdmin: data.clubAdminDraft || "{}" });
    if (text === "Clear name") to = "624:3825";
    if (
      (id === "508:8106" || id === "508:9076") &&
      /^(Save draft|Submit proposal|Resubmit proposal)$/i.test(text)
    ) {
      const draft = /draft/i.test(text);
      const error =
        validate(v) ||
        (!data.pdf ? "Attach your proposal PDF before submitting." : "");
      if (!draft && error) {
        setMessage(error);
        return;
      }
      save({
        proposal: JSON.stringify(v),
        [id === "508:9076" ? "revision" : "proposal"]: JSON.stringify(v),
        status: draft ? "Draft" : "Pending Approval",
        decision: "",
        event: "",
        submitted: draft ? "" : JSON.stringify(v),
      });
      to = draft ? "508:8358" : "508:8490";
    }
    if (text === "Publish event" && id === "508:9900") {
      const error = validate(v);
      if (error) {
        setMessage(error);
        return;
      }
      save({ event: JSON.stringify(v) });
    }
    if (to === "837:32") save({ status: "Published" });
    if (text === "View PDF" && group === "committee") {
      open("Proposal document", data.pdf || "Event proposal and safety plan", {
        "Open sample PDF": "624:1431",
      });
      return;
    }
    if (text === "Add venue detail") {
      save({ venue: "JC Hall, Sunway University" });
      setMessage("JC Hall, Sunway University");
      return;
    }
    if (text === "All registrations") {
      open("Registration filter");
      return;
    }
    if (text === "All publishers") {
      open("All publishers");
      return;
    }
    if (node.id === "648:540") {
      save({ language: text });
      go("648:73");
      return;
    }
    if (text === "English") {
      go("648:385");
      return;
    }
    if (
      text === "Cancel" &&
      id === "220:12795" &&
      (v["Full name"] !== defaults["Full name"] ||
        v["Email address"] !== defaults["Email address"] ||
        v.Programme !== defaults.Programme)
    ) {
      save({ studentDraft: JSON.stringify(v) });
      go("220:13261");
      return;
    }
    if (/^(Light Mode|Dark Mode)$/.test(text)) {
      save({ display: text });
      return;
    }
    if (/^(Small|Medium|Large)$/.test(text)) {
      save({ size: text });
      if (!to) return;
    }
    if (/^Drafts ·|^Published ·/.test(text)) {
      setActive(text.split(" ·")[0]);
      return;
    }
    if (/^(All|Registered|Cancelled) ·/.test(text) && !to) {
      setActive(text.split(" ·")[0]);
      return;
    }
    if (name === "Date filter" || name === "Sort control") {
      open(name);
      return;
    }
    if (text === "Export CSV" && id === "508:11801") {
      open("Export CSV", active || "All");
      return;
    }
    if (to) {
      go(destination(id, to, readStore()));
      return;
    }
  }
  const compact = width <= (group === "auth" ? 760 : 850);
  const view: View = {
    id,
    group,
    register,
    fields,
    run,
    values: substitutions(id, data),
    store: data,
    root,
    active,
    password,
    change,
    upload,
    narrow: compact,
  };
  const zoom = compact ? 1 : Math.min(1, width / 1440);
  return (
    <>
      {group !== "auth" && (
        <header className="mobile-bar">
          <div>
            <strong className="text-xl">Clubify</strong>
            <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
              Menu ☰
            </button>
          </div>
          {menu && (
            <nav>
              {Object.entries(portalLinks[group]).map(([title, key]) => (
                <button
                  key={key}
                  onClick={() => {
                    setMenu(false);
                    go(destination(id, key, data));
                  }}
                >
                  {title}
                </button>
              ))}
              <button onClick={() => go(start)}>Sign out</button>
            </nav>
          )}
        </header>
      )}
      <main className="overflow-x-auto">
        <div
          className={
            "screen " +
            group +
            (group === "student" && data.display === "Dark Mode"
              ? " dark-display"
              : "")
          }
          data-screen={id}
          data-size={group === "student" ? data.size : undefined}
          style={{ height, zoom }}
        >
          <Layer node={root} view={view} />
        </div>
      </main>
      <input
        type="file"
        ref={file}
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f, pdf.current);
          e.target.value = "";
        }}
      />
      {!review && (
        <footer className="demo">
          <button onClick={() => go(start)}>Switch portal</button>
          <button onClick={() => open("Screen index")}>
            Screen index · Ctrl K
          </button>
          {flow && (
            <button onClick={() => go(flow[3])}>Use demo account</button>
          )}
          {id === "508:8106" && (
            <button onClick={fillProposal}>Use sample proposal</button>
          )}
          {id === "508:9434" && (
            <button onClick={() => go("508:9591")}>Use sample poster</button>
          )}
          {id === "508:9591" && (
            <button onClick={() => go("508:9739")}>
              Simulate extraction failure
            </button>
          )}
          <button onClick={() => open("Reset demo")}>Reset demo</button>
        </footer>
      )}
      {message && (
        <button
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-ink text-white rounded-xl px-6 py-3 shadow-lg z-50"
          onClick={() => setMessage("")}
        >
          {message} ×
        </button>
      )}
      {panel && (
        <Panel
          state={panel}
          section={section}
          close={() => setPanel(undefined)}
          choose={go}
          save={save}
          filter={setActive}
        />
      )}
    </>
  );
}
