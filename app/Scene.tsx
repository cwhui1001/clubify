/* eslint-disable @next/next/no-img-element */
import { createElement, type KeyboardEvent } from "react";
import type { UseFormRegister } from "react-hook-form";
import {
  label,
  target,
  ratings,
  type Scene,
  type Field,
  type Fields,
} from "./model";
import { filterCards, rowsFor } from "./mock";
import { HelpSection } from "./Help";

export interface View {
  id: string;
  group: string;
  fields: Map<Scene, Field>;
  register: UseFormRegister<Fields>;
  run: (node: Scene, text: string, to?: string) => void;
  values: Fields;
  store: Fields;
  root: Scene;
  active: string;
  password: boolean;
  narrow: boolean;
  change: (key: string, value: string) => void;
  upload: (file: File, pdf: boolean) => void;
}

function FormControl({
  node,
  field,
  view,
}: {
  node: Scene;
  field: Field;
  view: View;
}) {
  const { key, placeholder } = field;
  const password = key === "Password";
  const type =
    password && !view.password
      ? "password"
      : key.includes("email") || key === "Email address"
        ? "email"
        : key === "Expected participants"
          ? "number"
          : key === "Search"
            ? "search"
            : "text";
  const multiline = /description|Comment|Content|Message|Reason/i.test(key);
  const props = {
    ...view.register(key, {
      onChange: (e) => view.change(key, e.target.value),
    }),
    "aria-label": key,
    placeholder,
    autoComplete: password ? "current-password" : "off",
  };
  const icon = node.children?.find(
    (n) => n.name === "mail" || n.name === "eye-off" || n.name === "search",
  );
  return (
    <div data-layer={node.name} className={node.css} data-edit={key}>
      {icon &&
        (password ? (
          <button
            type="button"
            aria-label="Show or hide password"
            aria-pressed={view.password}
            onClick={() => view.run(node, "Show password")}
          >
            <Layer node={icon} view={view} />
          </button>
        ) : (
          <Layer node={icon} view={view} />
        ))}
      {multiline ? (
        <textarea {...props} />
      ) : (
        <input
          type={type}
          {...props}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              view.run(node, key === "Search" ? "Search" : "Log In", node.to);
            }
          }}
        />
      )}
    </div>
  );
}

export function Layer({
  node,
  view,
  inside = false,
}: {
  node: Scene;
  view: View;
  inside?: boolean;
}): React.ReactNode {
  const { id, group, values, store, active } = view;
  const name = node.name || "";
  const text = label(node);
  if (node.id === "220:3249" && store.finance === "yes") {
    return (
      <div className={node.css}>
        {node.children?.map((child, i) => (
          <Layer key={i} node={child} view={view} />
        ))}
        <section className="extra-event rounded-2xl bg-white p-6 border border-gray-200 flex items-center justify-between">
          <strong>
            {values["The Finance Exchange 2026"] || "The Finance Exchange 2026"}
          </strong>
          <button
            className="text-brand font-semibold"
            onClick={() => view.run(node, "Cancel Registration", "220:4993")}
          >
            Cancel Registration
          </button>
        </section>
      </div>
    );
  }
  if (id === "588:309" && name.startsWith("image "))
    return <HelpSection node={node} />;
  if (node.id === "648:540")
    return (
      <section
        className={
          node.css + " bg-white border border-gray-200 rounded-lg p-1 z-10"
        }
      >
        {["English", "简体中文", "Bahasa Melayu"].map((language) => (
          <button
            type="button"
            className="block w-full p-2 text-left hover:bg-[#eeeafe]"
            key={language}
            onClick={() => view.run(node, language, "648:73")}
          >
            {language}
            {language === (store.language || "English") ? " ✓" : ""}
          </button>
        ))}
      </section>
    );
  if (name === "Tutorial context")
    return (
      <div inert className={node.css}>
        {node.children?.map((child, i) => (
          <Layer key={i} node={child} view={view} />
        ))}
      </div>
    );
  if (name === "Event Grid" && id === "220:1048") {
    const cards = filterCards(node, active, store);
    return (
      <div data-layer={name} className={node.css + " event-grid"}>
        {cards.map((card) => (
          <Layer key={card.id} node={card} view={view} />
        ))}
        {!cards.length && (
          <div className="p-6 text-muted">No search matches</div>
        )}
      </div>
    );
  }
  if (name === "Table row" && active && active !== "All") {
    const query = active === "Drafts" ? "Draft" : active;
    if (!text.toLowerCase().includes(query.toLowerCase())) return null;
  }
  if (
    (name === "Club announcement" ||
      name === "Featured university notice" ||
      (id === "508:12023" && name === "Information card")) &&
    active &&
    active !== "All" &&
    !text
      .toLowerCase()
      .includes((active === "Drafts" ? "Draft" : active).toLowerCase())
  )
    return null;
  if (
    group === "admin" &&
    node.children?.[0]?.name === "Table header surface"
  ) {
    const filtered = rowsFor(node, active, store, values);
    if (view.narrow) {
      const rows: Scene[][] = [];
      for (const item of filtered) {
        if (item.name === "Row divider") rows.push([]);
        else rows.at(-1)?.push(item);
      }
      return (
        <div className="mobile-table bg-white rounded-xl">
          {rows.map((row, k) => (
            <div key={k} data-mobile-row="true">
              {row.map((cell, i) => (
                <Layer node={cell} key={i} view={view} />
              ))}
            </div>
          ))}
          {!rows.length && "No matching records"}
        </div>
      );
    }
    return (
      <div data-layer={name} className={node.css}>
        {filtered.map((cell, i) => (
          <Layer key={cell.id || i} node={cell} view={view} />
        ))}
        {!filtered.some((c) => c.name === "Row divider") && (
          <p className="absolute left-4 top-20 text-muted">
            No matching records
          </p>
        )}
      </div>
    );
  }
  if (
    (name === "Registered event card" ||
      name === "Resume & Interview Workshop" ||
      name === "Campus Photography Walk") &&
    ((store.workshop === "no" && text.includes("Resume & Interview")) ||
      (store.photo === "no" && text.includes("Campus Photography")))
  )
    return null;
  if (
    (node.id === "220:3262" && store.workshop === "no") ||
    (node.id === "220:3267" && store.photo === "no")
  )
    return null;
  const field = view.fields.get(node);
  if (field) return <FormControl node={node} view={view} field={field} />;
  if (node.src)
    return (
      <img
        src={"/art/" + node.src}
        alt=""
        className={node.css}
        draggable={false}
      />
    );
  if (name === "Checkbox")
    return (
      <input
        className={node.css + " accent-brand"}
        type="checkbox"
        aria-label="Remember me"
        {...view.register("Remember")}
      />
    );
  let to = target(node, id, group, text);
  if (name === "star" && to && !ratings.includes(to)) to = node.to;
  const pick =
    name === "Document upload" ||
    name === "Choose / replace poster" ||
    name === "Choose poster";
  const option =
    (name === "Tab" || id === "508:11801") &&
    /^(All|Registered|Cancelled) · \d+$/.test(text);
  const local =
    pick ||
    option ||
    name === "Date filter" ||
    name === "Sort control" ||
    name === "Help link" ||
    name === "Export CSV" ||
    (/^(Submit Feedback|Save Changes|Review decision|Save changes|Publish|All publishers|Review changes)$/.test(
      text,
    ) &&
      !node.text &&
      /action|button/i.test(name)) ||
    (name === "Input" &&
      /^(Light Mode|Dark Mode|Small|Medium|Large|English|All registrations)$/.test(
        text,
      )) ||
    text === "Forgot password?" ||
    text === "Save draft" ||
    text === "Show or hide password" ||
    (node.tag === "a" &&
      !node.to &&
      !!text &&
      name !== "Input" &&
      name !== "Label" &&
      name !== "Dialog backdrop" &&
      name !== "Remember me");
  const interactive =
    (!inside || name === "bell") && (!!to || local) && !node.delay;
  const activate = () => view.run(node, text, to);
  const props = {
    className: node.css,
    "data-layer": node.name,
    "data-node": node.id,
    "data-art":
      /^(Event poster|Featured poster|Registration chart|Chart plot|Performance chart|Finance Exchange poster)$/i.test(
        name,
      ) || undefined,
    "data-art-icon":
      (node.children?.length === 1 &&
        node.children[0].src &&
        !node.children[0].src.endsWith("png")) ||
      undefined,
    style: node.mask ? { maskImage: "url(/art/" + node.mask + ")" } : undefined,
    ...(option ? { "data-active": view.active === text.split(" ·")[0] } : {}),
    ...(pick
      ? {
          onDragOver: (e: React.DragEvent) => e.preventDefault(),
          onDrop: (e: React.DragEvent) => {
            e.preventDefault();
            const f = e.dataTransfer.files[0];
            if (f) view.upload(f, text.includes("PDF"));
          },
        }
      : {}),
    ...(interactive
      ? {
          role: "button",
          tabIndex: 0,
          "aria-label":
            name === "star" && to
              ? "Rating " + (ratings.indexOf(to) + 1)
              : text || name,
          "data-go": to,
          onClick: (e: React.MouseEvent) => {
            e.stopPropagation();
            activate();
          },
          onKeyDown: (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              activate();
            }
          },
        }
      : {}),
  };
  let copy = node.text;
  if (
    copy &&
    store.adminPublished &&
    copy.startsWith("Your next chapter starts with a club")
  )
    copy = JSON.parse(store.announcement || "{}").Title || copy;
  if (
    copy &&
    store.adminPublished &&
    copy.startsWith("November is full of student-led")
  )
    copy = JSON.parse(store.announcement || "{}").Content || copy;
  if (copy && store.clubPublished && store.finance !== "no") {
    const notice: Fields = JSON.parse(store.notice || "{}");
    if (copy.startsWith("Join industry voices and fellow students"))
      copy = notice.Message || copy;
    if (copy.startsWith("The Finance Exchange 2026 — registration is open"))
      copy = notice["Announcement title"] || copy;
  }
  if (copy && Object.hasOwn(values, copy)) copy = values[copy];
  if (id === "508:11600" && node.id === "520:1110" && store.finance === "no")
    copy = "Cancelled";
  if (
    name === "Table row" &&
    id === "508:7257" &&
    node.id === "508:7350" &&
    store.status
  ) {
    const status = store.status;
    const cells = node.children?.map((cell, i) => {
      if (i === node.children!.length - 1)
        return {
          ...cell,
          children: [
            {
              tag: "span",
              css: "text-brand text-[13px] font-semibold",
              text:
                status === "Approved"
                  ? "Create event"
                  : status === "Draft"
                    ? "Continue Editing"
                    : status === "Published"
                      ? "Manage event"
                      : status === "Pending Approval"
                        ? "View Proposal"
                        : "Edit / Resubmit",
            },
          ],
        };
      if (label(cell) === "Approved")
        return {
          ...cell,
          children: [
            { tag: "span", css: "text-[13px] font-semibold", text: status },
          ],
        };
      return cell;
    });
    return (
      <div className={node.css}>
        {cells?.map((c, i) => (
          <Layer key={i} node={c} view={view} />
        ))}
      </div>
    );
  }
  const tag =
    node.tag === "span"
      ? "span"
      : node.tag === "p"
        ? "p"
        : name === "Remember me"
          ? "label"
          : "div";
  return createElement(
    tag,
    props,
    copy ??
      node.children?.map((child, i) => (
        <Layer
          key={i}
          node={child}
          view={view}
          inside={inside || interactive}
        />
      )),
  );
}
