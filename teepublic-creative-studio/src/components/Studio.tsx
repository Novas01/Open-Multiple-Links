import { useEffect } from "react";
import { useStudioStore } from "../store/useStudioStore";
import { Card } from "./Card";
import { CopyButton } from "./CopyButton";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="group flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wide text-black/50">{label}</div>
        <div className="mt-1 font-medium leading-relaxed">{value}</div>
      </div>
      <CopyButton text={value} className="opacity-0 group-hover:opacity-100" />
    </div>
  );
}

export function Studio() {
  const {
    niches,
    selectedNicheIndex,
    storeNames,
    bio,
    emails,
    designs,
    regenerateFlow,
    regenerateNiches,
    selectNiche,
    regenerateStoreNames,
    regenerateBio,
    regenerateEmails,
    regenerateDesigns,
    generateAgain,
  } = useStudioStore();

  useEffect(() => {
    if (niches.length === 0) regenerateFlow();
  }, [niches.length, regenerateFlow]);

  const selectedNiche =
    selectedNicheIndex != null ? niches[selectedNicheIndex] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">TeePublic Creative Studio</h1>
          <p className="mt-1 text-sm text-black/60">A lightweight creative assistant for niche, writing, and SEO.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={regenerateFlow}
            className="button-focus rounded-md border border-black/10 bg-black text-white px-3 py-1.5 text-sm font-medium hover:bg-black/90"
          >
            Regenerate Flow
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card
          title="Niche Ideas"
          action={
            <button
              onClick={regenerateNiches}
              className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
            >
              Regenerate
            </button>
          }
        >
          <div className="space-y-3">
            {niches.map((n, idx) => (
              <button
                key={n.id}
                onClick={() => selectNiche(idx)}
                className={`w-full rounded-lg border px-3 py-2 text-left transition ${
                  idx === selectedNicheIndex
                    ? "border-black bg-black text-white"
                    : "border-black/10 hover:border-black/30 hover:bg-black/5"
                }`}
              >
                <div className="text-sm font-semibold">{n.title}</div>
                <div className={idx === selectedNicheIndex ? "text-white/80 text-sm" : "text-black/60 text-sm"}>
                  {n.description}
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card
          title="Store Name"
          action={
            <button
              onClick={regenerateStoreNames}
              className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
            >
              Regenerate
            </button>
          }
        >
          <div className="space-y-2">
            {storeNames.map((name) => (
              <Row key={name} label="Option" value={name} />
            ))}
          </div>
        </Card>

        <Card
          title="Store Bio"
          action={
            <button
              onClick={regenerateBio}
              className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
            >
              Regenerate
            </button>
          }
        >
          {bio && <Row label="Bio" value={bio} />}
        </Card>

        <Card
          title="Email Names"
          action={
            <button
              onClick={regenerateEmails}
              className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
            >
              Regenerate
            </button>
          }
        >
          <div className="space-y-2">
            {emails.map((e) => (
              <Row key={e} label="Email" value={e} />
            ))}
          </div>
        </Card>

        <Card
          title="Design Ideas"
          action={
            <div className="flex gap-2">
              <button
                onClick={regenerateDesigns}
                className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
              >
                Regenerate
              </button>
              <button
                onClick={generateAgain}
                className="button-focus rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10"
              >
                Generate Again
              </button>
            </div>
          }
        >
          <div className="space-y-4">
            {designs.map((d) => (
              <div key={d.id} className="rounded-lg border border-black/10 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold">{d.title}</div>
                    <div className="text-xs text-black/60">Main tag {d.mainTag}</div>
                  </div>
                  <CopyButton text={`${d.title} — ${d.description} — ${d.tags.join(", ")}`} size="sm" />
                </div>
                <div className="mt-2 text-sm">{d.description}</div>
                <div className="mt-2 text-xs text-black/60">Tags {d.tags.join(", ")}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
