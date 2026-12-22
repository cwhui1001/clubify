/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { href, type Scene } from "./model";

const topics = [
  [
    "Discover Events",
    "Find activities by date or category.",
    "220:1048",
    "How do I find an event?",
    "Use the search bar or select an event category in Discover Events.",
  ],
  [
    "My Events",
    "Select My Events to manage bookings.",
    "220:7631",
    "How do I register for an event?",
    "Open View Details, choose Register and confirm your place.",
  ],
  [
    "Event Feedback",
    "Rate events you attended.",
    "220:8448",
    "How do I cancel my registration?",
    "Open My Events, choose Cancel Registration and confirm the cancellation.",
  ],
  [
    "Announcements",
    "Read updates from clubs.",
    "220:11678",
    "How do I give feedback?",
    "Choose Past in My Events, then Give Feedback for an attended event. Select a rating and submit.",
  ],
  [
    "My Profile",
    "Update your personal details.",
    "220:12686",
    "How do I update my profile?",
    "In My Profile choose Edit Profile. Update your details and choose Save Changes.",
  ],
];
export function HelpSection({ node }: { node: Scene }) {
  const [item, setItem] = useState(-1);
  if (node.id === "599:449")
    return (
      <section className={node.css + " faq"}>
        <h2 className="mb-5 font-bold text-xl">Frequently asked questions</h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
          {topics.map(([, , , question, answer], index) => (
            <article key={question}>
              <button
                className="flex w-full justify-between px-6 py-4 text-[15px] font-semibold"
                aria-expanded={index === item}
                onClick={() => setItem(index === item ? -1 : index)}
              >
                {question}
                <span>{index === item ? "−" : "⌄"}</span>
              </button>
              {index === item && (
                <p className="px-6 pb-4 text-muted text-sm">{answer}</p>
              )}
            </article>
          ))}
        </div>
      </section>
    );
  const src = "/art/" + node.children?.[0].src;
  if (node.id === "588:446")
    return (
      <section className={node.css + " px-6 pt-2"}>
        <h2 className="text-lg font-bold mb-3">Video tutorials</h2>
        <div className="flex gap-4">
          {[
            [
              "Find an Event",
              "Search by keyword and narrow down your results.",
              "479:468",
            ],
            [
              "Register for or Cancel an Event",
              "Book a place or cancel an existing registration.",
              "220:4151",
            ],
            [
              "Submit Event Feedback",
              "Share a rating and comments after an event.",
              "220:8651",
            ],
          ].map(([title, description, id], i) => (
            <article
              key={id}
              className="w-[300px] overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
            >
              <img
                className="h-[110px] w-full max-w-none object-none"
                alt=""
                src={src}
                style={{ objectPosition: -25 - 316 * i + "px -43px" }}
              />
              <section className="p-4">
                <strong className="text-[15px]">{title}</strong>
                <p className="text-xs mt-1 text-muted min-h-10">
                  {description}
                </p>
                <a
                  className="mt-2 block bg-brand text-white text-center font-semibold py-2 rounded-md text-sm"
                  href={href(id)}
                >
                  Watch Tutorial
                </a>
              </section>
            </article>
          ))}
        </div>
      </section>
    );
  return (
    <section className={node.css + " p-3"}>
      <div className="flex bg-white divide-x divide-gray-200 rounded-xl border border-gray-200">
        {topics.map(([title, description, id], i) => (
          <a className="p-4 flex-1 hover:bg-brand/5" href={href(id)} key={id}>
            <img
              alt=""
              className="size-9 object-none mb-3"
              src={src}
              style={{ objectPosition: -28 - 219.4 * i + "px -27px" }}
            />
            <strong className="text-[15px]">{title}</strong>
            <p className="text-sm text-muted mt-1">{description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
