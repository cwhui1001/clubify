import { label, layers, ratings, type Scene, type Fields } from "./model";
import { z } from "zod";

export function savedForm(id: string, data: Fields): Fields {
  if (ratings.includes(id) && data.feedbackDraft)
    return { Comment: data.feedbackDraft };
  const key: Fields = {
    "508:8106": "proposal",
    "508:9076": "revision",
    "508:9900": "event",
    "508:10837": "event",
    "508:12141": "notice",
    "508:12618": "club",
    "220:12795": "student",
    "220:12914": "studentDraft",
    "220:13033": "studentDraft",
    "624:3149": "clubAdmin",
    "624:3768": "admin",
    "624:3882": "adminDraft",
    "624:3593": "announcement",
    "624:3535": "announcement",
    "624:3649": "announcement",
    "624:1734": "rejection",
    "624:1650": "rejection",
  };
  return JSON.parse(data[key[id]] || "{}");
}
export function validate(v: Fields) {
  for (const [key, value] of Object.entries(v)) {
    if (/^(Event theme|Comment|Instagram|Facebook|Website|Search)$/.test(key))
      continue;
    if (!value.trim()) return key + " is required.";
    if (/email/i.test(key) && !z.email().safeParse(value).success)
      return "Enter a valid email address.";
  }
  const capacity = Number(v["Expected participants"]);
  if (
    "Expected participants" in v &&
    (!Number.isInteger(capacity) || capacity < 1)
  )
    return "Enter a positive whole number of participants.";
  const day = Date.parse(v["Event date"]);
  if (
    "Event date" in v &&
    (!Number.isFinite(day) ||
      !Number.isFinite(Date.parse(v["Registration deadline"])))
  )
    return "Enter a valid event date and registration deadline.";
  if (day < Date.parse(v["Registration deadline"]))
    return "Registration must close by the event date.";
  if ("Start time" in v) {
    const [start, end] = [v["Start time"], v["End time"]].map((t) =>
      Date.parse("Jan 1 2026 " + t),
    );
    if (!(end > start)) return "End time must be after start time.";
  }
  return "";
}
export const decisions: Fields = {
  "Confirm approval": "Approved",
  "Confirm rejection": "Rejected",
};
export function substitutions(id: string, data: Fields) {
  const map: Fields = {};
  const put = (key: string, value: string) => {
    if (value) map[key] = value;
  };
  const user = JSON.parse(data.student || "{}"),
    admin = JSON.parse(data.admin || "{}"),
    club = JSON.parse(data.club || "{}");
  put("Alex Tan", user["Full name"]);
  put("Computer Science", user.Programme);
  for (const email of [
    "alex.student@example.com",
    "23012345@imail.sunway.edu.my",
    "23012345t@imail.sunway.edu.my",
  ])
    put(email, user["Email address"]);
  put("Taylor Wong", admin.Name);
  put("taylor.wong@sunway.example", admin["University email"]);
  put("Sunway Business Investment Society", club["Club name"]);
  put("sbis.events@example.com", club["Contact email"]);
  put(
    "sbis@sunway.example",
    JSON.parse(data.clubAdmin || "{}")["Contact email"],
  );
  put(
    "Please add a named safety lead and an evacuation plan for JC Hall.",
    data.reason,
  );
  put(
    "Provide a named staffing and safety plan with check-in, crowd flow and emergency responsibilities. Add a detailed JC Hall seating and entry/exit arrangement for 120 participants.",
    data.reason,
  );
  if (data.status === "Changes Required" && id === "508:8827") {
    map["Rejected"] = "Changes Required";
    map["Trading Simulation Lab rejected"] = "Changes required";
  }
  if (data.pdf) {
    put("Choose PDF or drag it here", data.pdf);
    put("Choose replacement PDF or drag it here", data.pdf);
  }
  if (data.poster)
    put(
      "Optional: choose a poster, or complete the form manually.",
      data.poster,
    );
  const announcement = JSON.parse(data.announcement || "{}");
  for (const [original, field] of [
    ["Campus facilities update", "Title"],
    [
      "JC Hall will be closed for maintenance on 4 December. Please check your event venue in Clubify before travelling.",
      "Content",
    ],
  ])
    put(original, announcement[field]);
  const notice = JSON.parse(data.notice || "{}");
  put(
    "Your Finance Exchange event-day checklist",
    notice["Announcement title"],
  );
  put("Finance_Exchange_2026_Poster.png", data.poster);
  if (id === "220:9155" && data.rating) {
    put(
      "4 out of 5 · Very good",
      data.rating +
        " out of 5 · " +
        ["Poor", "Fair", "Good", "Very good", "Excellent"][+data.rating - 1],
    );
    map[
      "The practice interview helped me prepare for real interview questions."
    ] = data.comment || "—";
  }
  if (data.finance === "yes") {
    put("32 spots left", "31 spots left");
    put("32 spots available", "31 spots available");
    put("88 of 120 places taken", "89 of 120 places taken");
  }
  if (data.finance === "no" && id === "508:11600") {
    Object.assign(map, {
      "89": "88",
      "31": "32",
      "4": "5",
      "Registered · 89": "Registered · 88",
      "Cancelled · 4": "Cancelled · 5",
      "120 capacity − 89 active": "120 capacity − 88 active",
    });
  }
  put("Date: soonest first", data.sort);
  put("Any date", data.date);
  put("English", data.language);
  const proposal = JSON.parse(data.submitted || data.proposal || "{}"),
    event = JSON.parse(data.event || "{}");
  if (id === "508:8358") {
    const draft = savedForm("508:8106", data);
    [
      "Enter event title",
      "Enter event theme",
      "Describe the event purpose and programme",
      "Select a category",
      "Select event date",
      "Enter expected participants",
      "Select start time",
      "Select end time",
      "Enter venue",
      "Select registration deadline",
    ].forEach((s, i) => put(s, Object.values(draft)[i]));
  }
  if (id === "508:8490") {
    put("Select event date", proposal["Event date"]);
    if (proposal["Event title"])
      map[
        "Your Finance Exchange proposal is now awaiting review by Student LIFE."
      ] = proposal["Event title"] + " is now awaiting review by Student LIFE.";
  }
  if (
    [
      "508:8358",
      "508:8490",
      "508:9201",
      "624:926",
      "624:1206",
      "624:1281",
      "624:1356",
      "624:1487",
      "624:1816",
      "624:1567",
      "624:1650",
      "624:1734",
      "624:1431",
      "508:9434",
      "508:9591",
      "508:10029",
      "837:32",
      "508:10667",
      "508:10318",
      "624:14",
      "624:113",
      "624:218",
      "508:7257",
    ].includes(id) &&
    data.status
  ) {
    const item = ["508:10029", "837:32", "508:10667", "508:10318"].includes(id)
      ? { ...proposal, ...event }
      : proposal;
    put("The Finance Exchange 2026", item["Event title"]);
    put("JC Hall, Sunway University", item.Venue);
    put("20 Nov 2026", item["Event date"]);
    put("18 Nov 2026", item["Registration deadline"]);
    put("Career & Networking", item.Category);
    put(
      "120 participants",
      item["Expected participants"] &&
        item["Expected participants"] + " participants",
    );
  }
  if (data.status === "Published" && id.startsWith("220:")) {
    put("The Finance Exchange 2026", event["Event title"]);
    put("JC Hall, Sunway University", event.Venue);
    put("20 Nov 2026", event["Event date"]);
  }
  if (
    data.status === "Published" &&
    [
      "508:10483",
      "508:10667",
      "508:11600",
      "508:11801",
      "508:11391",
      "624:2079",
      "624:2325",
    ].includes(id)
  ) {
    put("The Finance Exchange 2026", event["Event title"]);
    put("JC Hall, Sunway University", event.Venue);
    put("20 Nov 2026", event["Event date"]);
  }
  if ((id === "508:8827" || id === "508:9076") && data.submitted) {
    put("Trading Simulation Lab", proposal["Event title"]);
    put("18 Dec 2026", proposal["Event date"]);
    if (data.status === "Rejected")
      put(
        "Trading Simulation Lab rejected",
        proposal["Event title"] + " rejected",
      );
  }
  if (data.status === "Published" && id === "220:4151")
    put("The Finance Exchange 2026", event["Event title"]);
  if (data.finance === "yes" && id === "220:1048")
    map["32 spots left"] = "Registered";
  if (data.pickle === "yes" && id === "220:1048")
    map["18 spots left"] = "Registered";
  return map;
}

export function destination(id: string, to: string, data: Fields) {
  if (to === "220:7631" || to === "220:4765") {
    if (data.pickle === "yes") return "220:3191";
    if (data.finance === "yes") return "220:4765";
    if (data.finance === "no") return "220:7631";
  }
  if (to === "220:1048" && data.pickle === "yes") return "220:3269";
  if (to === "220:4151" && data.finance === "yes") return "220:4564";
  if (to === "220:2992" && data.pickle === "yes" && id !== "220:3191")
    return "220:3125";
  if (to === "220:8448" && data.rating) return "220:9286";
  if (to === "220:11678" && data.read) return data.read;
  if (to === "508:9201" && data.status === "Rejected") return "508:8827";
  if (to === "508:9201" && data.status === "Changes Required")
    return "508:8827";
  if (to === "508:9201" && data.status === "Draft") return "508:8106";
  if (to === "508:9201" && data.status === "Published") return "508:10667";
  if (to === "624:3262" && data.adminPublished) return "624:3319";
  if (to === "624:302" && data.decision === "Approved") return "624:694";
  if (to === "624:372" && data.decision === "Rejected") return "624:771";
  if (to === "508:9201" && data.status === "Pending Approval")
    return "508:8490";
  if (to === "624:926" && id === "624:113" && data.decision)
    return (
      (
        {
          Approved: "624:1206",
          Rejected: "624:1281",
          "Changes Required": "624:1356",
        } as Fields
      )[data.decision] || to
    );
  return to;
}

export function rowsFor(node: Scene, query: string, data: Fields, map: Fields) {
  const result: Scene[][] = [];
  for (const child of node.children || []) {
    if (child.name === "Row divider" || !result.length) result.push([]);
    result.at(-1)!.push(child);
  }
  const header = result.shift() || [];
  const rows = result.filter((row) =>
    row
      .map((x) => map[label(x)] || label(x))
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return [
    ...header,
    ...rows.flatMap((row, i) =>
      row.map((cell) => {
        const offset = (result.indexOf(row) - i) * 62;
        const css = cell.css.replace(
          /top-\[(\d+)px\]/,
          (_, y) => "top-[" + (+y - offset) + "px]",
        );
        const record = row[1]?.text;
        if (
          data.decision &&
          record === "The Finance Exchange 2026" &&
          node.name === "University proposals"
        ) {
          if (cell.name?.startsWith("Status /"))
            return {
              ...cell,
              css,
              children: [
                { tag: "span", css: "text-[12px]", text: data.decision },
              ],
            };
          if (cell.name === "Quiet action")
            return {
              ...cell,
              css,
              to: (
                {
                  Approved: "624:1206",
                  Rejected: "624:1281",
                  "Changes Required": "624:1356",
                } as Fields
              )[data.decision],
              children: [{ tag: "span", css: "text-brand", text: "View →" }],
            };
        }
        if (
          cell.name === "Quiet action" &&
          !cell.to &&
          label(cell) === "Review →"
        ) {
          return {
            ...cell,
            css,
            to: record === "Campus Fitness Weekend" ? "624:2011" : "624:1944",
          };
        }
        return { ...cell, css };
      }),
    ),
  ];
}

export function filterCards(root: Scene, query: string, store: Fields) {
  const cards = layers(root).filter((x) => x.name === "Event Card");
  const date = store.date
    ? new Date(store.date + "T12:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const subset = cards.filter(
    (c) =>
      (!date || label(c).includes(date)) &&
      label(c).toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (store.sort === "Date: latest first") subset.reverse();
  return subset;
}

export function exportRecords(root: Scene, scope: string, finance: string) {
  const rows = layers(root)
    .filter((n) => n.name === "Table row")
    .map((n) => n.children?.map(label) ?? []);
  if (finance === "no" && rows[0]) rows[0][4] = "Cancelled";
  const records = rows.filter((row) => scope === "All" || row.at(-1) === scope);
  const csv = [
    ["Name", "Student ID", "University email", "Registration date", "Status"],
    ...records,
  ]
    .map((row) =>
      row.map((value) => '"' + value.replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "participants-" + scope + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return records.length;
}
