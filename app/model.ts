import catalog from "./catalog.json";

export const screens = new Map(catalog.map((entry) => [entry.id, entry]));
export const start = "754:1010";
export type Scene = {
  id?: string;
  name?: string;
  tag: string;
  css: string;
  text?: string;
  src?: string;
  mask?: string;
  children?: Scene[];
  to?: string;
  escape?: boolean;
  delay?: number;
};
export type Fields = Record<string, string>;
export type Field = { key: string; value: string; placeholder: string };
export function label(n: Scene): string {
  return (n.text ?? n.children?.map(label).join(" ") ?? "")
    .replace(/\s+/g, " ")
    .trim();
}
export function layers(n: Scene): Scene[] {
  return [n, ...(n.children?.flatMap(layers) ?? [])];
}
export const auth = [
  ["5:38450", "5:38534", "415:55", "439:242", "479:468"],
  ["736:268", "736:317", "736:382", "736:440", "508:7016"],
  ["736:524", "736:573", "736:638", "736:696", "624:14"],
];
export const ratings = [
  "220:9490",
  "220:10004",
  "220:10518",
  "220:8903",
  "220:11163",
];
const proposal =
  "Event title|Event theme|Event description|Category|Event date|Expected participants|Start time|End time|Venue|Registration deadline";
const event =
  "Event title|Event date|Time|Venue|Event description|Category|Capacity|Registration deadline";
const profile = "Full name|Email address|Programme";
const formNames: Fields = {
  "508:8106": proposal,
  "508:9076": proposal.replace("Event theme|", ""),
  "508:9900": event,
  "508:10837": event,
  "508:12141": "Announcement title|Message",
  "508:12618":
    "Club name|Club description|Category|Campus|Contact email|Instagram|Facebook|Website",
  "220:12795": profile,
  "220:12914": profile,
  "220:13033": profile,
};
export function fieldsFor(root: Scene, id: string) {
  const fields = new Map<Scene, Field>();
  const keys = (
    auth.some((a) => a.includes(id) && a[4] !== id)
      ? "Email address|Password"
      : formNames[id] || ""
  ).split("|");
  for (const n of layers(root)) {
    const name = n.name || "";
    const value = label(n);
    let key = "";
    if (name === "Input") {
      key = keys.shift() || "";
      if (/^Search/i.test(value)) key = "Search";
      if (
        ratings.includes(id) ||
        ["220:8651", "220:8777", "220:9029", "220:9747"].includes(id)
      )
        key = "Comment";
    } else if (/ input$/i.test(name) && n.children && n !== root) {
      key = /^Search/i.test(name)
        ? "Search"
        : name.replace(/( \*)? input$/i, "");
    }
    if (
      !key ||
      ["Capacity", "Department", "Institution", "Student ID"].includes(key) ||
      (key === "Club name" && id === "624:3149")
    )
      continue;
    const empty =
      /^(Enter |Select |Describe |Add a |Write |Search |Not provided|••|Choose )/i.test(
        value,
      );
    fields.set(n, {
      key,
      value: empty ? "" : value,
      placeholder: empty && key !== "Password" ? value : "",
    });
  }
  return fields;
}
export const portalLinks: Record<string, Fields> = {
  student: {
    "Discover Events": "220:1048",
    "My Events": "220:7631",
    Announcements: "220:11678",
    "My Profile": "220:12686",
    "Help & support": "588:309",
  },
  committee: {
    Dashboard: "508:7016",
    "My Events": "508:10483",
    "Event Proposals": "508:7257",
    Participants: "508:11391",
    Announcements: "508:12023",
    "Club Profile": "508:12504",
  },
  admin: {
    Dashboard: "624:14",
    "Event Approvals": "624:113",
    "All Events": "624:2079",
    Clubs: "624:2667",
    Announcements: "624:3262",
    "My Profile": "624:3713",
  },
};
export function target(n: Scene, id: string, group: string, text: string) {
  if (n.delay) return;
  if (text === "Sign out")
    return group === "admin" && id !== "624:3998" ? "624:3998" : start;
  if (text === "Switch portal") return start;
  if (n.name === "Navigation item" || n.name === "Help link")
    return portalLinks[group]?.[text] || n.to;
  if (text === "Past events" && id === "220:3191") return "220:8448";
  if (text === "View event" && id === "220:3191") return "220:3125";
  if (text === "Request changes" && n.name === "Secondary action")
    return "624:1356";
  if (text === "Log In") return auth.find((a) => a.includes(id))?.[3];
  if (n.name === "Account identity" && group === "student") return "220:12686";
  if (id === "624:926" && text === "Approve proposal") return "624:1487";
  if (text === "Review →" && !n.to) return "624:926";
  if (text === "View Feedback" && n.name === "Action button") return "220:9155";
  if (text === "View →" && !n.to && n.name === "Quiet action")
    return "624:3432";
  if (text === "Edit club information" && n.name === "Primary action")
    return "624:3149";
  if (text === "Review changes" && n.name === "Primary action")
    return "624:3202";
  if (n.name === "Primary action" && text === "Search" && !n.to)
    return id === "624:2741" ? "624:2741" : "624:617";
  if (n.name === "Quiet action" && text === "Clear name") return "624:3825";
  if (text === "Approve proposal" && n.name === "Primary action")
    return "624:1487";
  if (text === "Reject proposal" && n.name === "Secondary action")
    return "624:1567";
  if (text === "← Event Approvals" && n.name === "Quiet action")
    return "624:113";
  if (text === "View PDF" && n.name === "File action") return "624:1431";
  if (text === "Clear search") return "624:2667";
  if (text === "Clear filters" && group === "admin")
    return id === "624:2251" || id === "624:2600" || id === "624:2177"
      ? "624:2079"
      : "624:113";
  if (n.name === "Back button") return "220:1048";
  if (text === "All Events" && n.name === "Category filter") return "220:1048";
  if (n.name === "Switch portal") return start;
  return n.to;
}
export function readStore(): Fields {
  try {
    return JSON.parse(localStorage.getItem("clubify-demo") || "{}");
  } catch {
    return {};
  }
}
export const routes: Fields = {
  "754:1010": "portal",
  "5:38450": "login/student",
  "736:268": "login/committee",
  "736:524": "login/admin",
  "220:1048": "student/events",
  "220:7631": "student/my-events",
  "220:11678": "student/announcements",
  "220:12686": "student/profile",
  "508:7016": "committee",
  "508:7257": "committee/proposals",
  "508:10483": "committee/events",
  "508:11391": "committee/participants",
  "508:12023": "committee/announcements",
  "508:12504": "committee/club",
  "624:14": "admin",
  "624:113": "admin/approvals",
  "624:2079": "admin/events",
  "624:2667": "admin/clubs",
  "624:3262": "admin/announcements",
  "624:3713": "admin/profile",
};
export function href(id: string) {
  return (
    "#/" + (routes[id] || screens.get(id)?.group + "/" + id.replace(":", "-"))
  );
}
export function current() {
  const path = location.hash.slice(2);
  const id =
    Object.keys(routes).find((k) => routes[k] === path) ||
    path.split("/").pop()?.replace("-", ":");
  return id && screens.has(id) ? id : start;
}
