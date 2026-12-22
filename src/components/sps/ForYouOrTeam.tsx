import { User, Users } from "lucide-react";
import { tc } from "@/lib/titleCase";

export type JoinAs = "Individual" | "Company";
export type JoinCard = { title: string; text: string; button: string };

/** Two clear choices near the top of the page: join yourself, or train your team. Each opens the form already set. */
export function ForYouOrTeam({ self, team, onPick, className = "bg-background" }: { self: JoinCard; team: JoinCard; onPick: (as: JoinAs) => void; className?: string }) {
  const cards = [
    { as: "Individual" as const, label: "For yourself", Icon: User, ...self },
    { as: "Company" as const, label: "For your team", Icon: Users, ...team },
  ];
  return (
    <section className={`${className} py-14 md:py-16`}>
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl md:text-4xl">{tc("Is it for you or your team?")}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cards.map(({ as, label, Icon, title, text, button }) => (
            <article key={as} className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Icon className="h-5 w-5" aria-hidden /> {tc(label)}
              </p>
              <h3 className="mt-3 font-display text-2xl">{tc(title)}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{text}</p>
              <button
                onClick={() => onPick(as)}
                className={`mt-6 rounded-full border-2 border-primary px-6 py-3 font-semibold transition sm:self-start ${as === "Individual" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-primary hover:bg-primary hover:text-primary-foreground"}`}
              >
                {tc(button)}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
