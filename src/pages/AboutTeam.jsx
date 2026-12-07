import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { fetchTeam } from "../api/teamApi";

/* ------------------------------ helpers ------------------------------ */

// Leaders = Managing Partner / Heads. Everyone else is a team member.
const isLeader = (member) => /partner|head/i.test(member.designation || "");

// "education" is one text field. Put each qualification on its own line
// (or separate them with ";") in the admin panel and they show as chips.
const toChips = (text = "") =>
  text
    .split(/[\n;]+/)
    .map((item) => item.trim())
    .filter(Boolean);

// Smaller, faster Cloudinary image (auto format, auto quality, max 800px wide).
const optimise = (url = "") =>
  url.includes("/upload/")
    ? url.replace("/upload/", "/upload/f_auto,q_auto,w_800/")
    : url;

const initials = (name = "") =>
  name
    .replace(/^er\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

// Sorts by `order` when the backend has it, otherwise oldest first.
const byOrder = (a, b) =>
  (a.order ?? 0) - (b.order ?? 0) ||
  new Date(a.createdAt) - new Date(b.createdAt);

/* ------------------------------ pieces ------------------------------- */

const Photo = ({ member, className }) => {
  const [failed, setFailed] = useState(false);
  const src = member.photo?.url;

  if (!src || failed) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-primary text-4xl font-bold text-secondary`}
        aria-label={member.name}
      >
        {initials(member.name)}
      </div>
    );
  }

  return (
    <img
      src={optimise(src)}
      alt={member.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover object-top transition duration-500 group-hover:scale-105`}
    />
  );
};

const LeaderCard = ({ member }) => {
  const chips = toChips(member.education);

  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition duration-300 hover:shadow-xl">
      <div className="overflow-hidden bg-border">
        <Photo member={member} className="h-80 w-full" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-heading">{member.name}</h3>
        <p className="mb-4 font-medium text-secondary">{member.designation}</p>

        {chips.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {chips.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-primary"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        {member.note && (
          <p className="text-sm leading-6 text-body">{member.note}</p>
        )}
      </div>
    </div>
  );
};

const MemberCard = ({ member }) => {
  const chips = toChips(member.education);

  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition duration-300 hover:shadow-xl">
      <div className="overflow-hidden bg-border">
        <Photo member={member} className="h-72 w-full" />
      </div>

      <div className="border-t-4 border-secondary p-6 text-center">
        <h3 className="mb-1 text-lg font-bold text-heading">{member.name}</h3>
        <p className="text-sm font-medium text-muted">{member.designation}</p>

        {chips.length > 0 && (
          <p className="mt-2 text-xs text-muted">{chips.join(" · ")}</p>
        )}
      </div>
    </div>
  );
};

const Skeleton = () => (
  <div className="animate-pulse overflow-hidden rounded-2xl border border-border bg-background">
    <div className="h-72 bg-border" />
    <div className="space-y-3 p-6">
      <div className="mx-auto h-4 w-2/3 rounded bg-border" />
      <div className="mx-auto h-3 w-1/2 rounded bg-border" />
    </div>
  </div>
);

/* ------------------------------- page -------------------------------- */

const AboutTeam = () => {
  const [team, setTeam] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const load = useCallback((signal) => {
    setStatus("loading");
    fetchTeam(signal)
      .then((data) => {
        setTeam(data);
        setStatus("ready");
      })
      .catch((error) => {
        if (axios.isCancel(error)) return;
        setStatus("error");
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const { leaders, members } = useMemo(() => {
    const sorted = [...team].sort(byOrder);
    return {
      leaders: sorted.filter(isLeader),
      members: sorted.filter((member) => !isLeader(member)),
    };
  }, [team]);

  return (
    <section className="bg-surface px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">
            Meet Our Team
          </p>
          <h2 className="mb-4 text-3xl font-bold text-heading md:text-4xl">
            The Experts Behind Our Work
          </h2>
          <p className="mx-auto max-w-2xl leading-7 text-muted">
            Alone we can do so little; together we can do so much. Our team
            brings together structural design expertise, steel detailing
            experience and close co-ordination with clients and site teams.
          </p>
        </div>

        {/* Loading */}
        {status === "loading" && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="rounded-2xl border border-border bg-background p-10 text-center">
            <p className="mb-4 text-body">
              We could not load the team right now.
            </p>
            <button
              type="button"
              onClick={() => load()}
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty */}
        {status === "ready" && team.length === 0 && (
          <p className="text-center text-muted">
            Our team details will be available soon.
          </p>
        )}

        {/* Data */}
        {status === "ready" && team.length > 0 && (
          <>
            {leaders.length > 0 && (
              <div className="mb-10 grid gap-8 md:grid-cols-2">
                {leaders.map((member) => (
                  <LeaderCard key={member._id} member={member} />
                ))}
              </div>
            )}

            {members.length > 0 && (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => (
                  <MemberCard key={member._id} member={member} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default AboutTeam;