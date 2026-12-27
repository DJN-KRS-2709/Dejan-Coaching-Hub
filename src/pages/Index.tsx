import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import IntroCallLink from "@/components/IntroCallLink";
import { ClientCases, REAL_TESTIMONIALS, Testimonials, WorkedWith } from "@/components/Proof";
import StagePath from "@/components/StagePath";
import { Eyebrow, PageShell, Section, SectionHead, TEXT_LINK } from "@/components/site";
import {
  BESPOKE_WORKSHOPS_LINE,
  EXECUTIVE_ADVISORY,
  PRICE_ANCHOR,
  STEP1,
  STEP2,
} from "@/content/enterprise";
import type { Mode } from "@/content/stages";
import { usePageTitle } from "@/hooks/use-page-title";
import { ROLE_TITLE } from "@/lib/links";
import { cn } from "@/lib/utils";

const HERO_HEADLINE = "From AI experiments to AI-native product teams.";
const PAGE_DESCRIPTION = `Dejan Krstic, ${ROLE_TITLE}. I help product organizations move from scattered pilots to workflows and products their teams can run in production. Ex-CPO at Product School · Spotify · SoundCloud.`;

const Index = () => {
  usePageTitle(HERO_HEADLINE.replace(/\.$/, ""), PAGE_DESCRIPTION);
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>("team");
  const [active, setActive] = useState(0);
  useEffect(() => {
    const audience = params.get("for");
    if (audience === "team" || audience === "person") setMode(audience);
    const stage = Number(params.get("stage"));
    if (stage >= 1 && stage <= 5) setActive(stage - 1);
  }, [params]);

  return (
    <PageShell>
      <section className="pb-12 pt-12 md:pb-20 md:pt-24">
        <div className="container px-4 md:px-6">
          <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div className="animate-fade-in">
              <Eyebrow>{ROLE_TITLE}</Eyebrow>
              <div className="mt-3 flex items-center gap-3">
                <img
                  src="/images/dejan-avatar-160.jpg"
                  width={160}
                  height={160}
                  alt="Dejan Krstic"
                  className="h-12 w-12 shrink-0 rounded-full border border-ink/10 object-cover lg:hidden"
                />
                <p className="text-sm font-semibold text-ink">
                  Ex-CPO at Product School{" "}
                  <span className="inline-block">· Spotify · SoundCloud</span>
                </p>
              </div>
              <h1 className="mt-5 max-w-[18ch] text-balance font-display text-[clamp(min(2.45rem,10.5vw),9vw,8.4rem)] text-ink sm:max-w-none lg:max-w-[16ch] lg:text-[clamp(3.25rem,5.5vw,6.5rem)]">
                From AI experiments to{" "}
                <span className="text-brand">AI-native</span> product teams.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 md:text-xl">
                I help product organizations move from scattered pilots to workflows and products their teams can run
                in production. Start with a diagnostic, then a transformation program built on your real work.
              </p>
              <p className="mt-5 max-w-2xl text-sm font-medium tabular-nums leading-relaxed text-ink/70 md:text-base">
                {PRICE_ANCHOR}
              </p>
              <div className="mt-8 grid justify-items-start">
                <IntroCallLink size="lg" />
                <Link to="/self-check" className={cn(TEXT_LINK, "mt-3 text-sm text-ink/80")}>
                  Not sure where you are? Take the self-check
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="ml-auto hidden w-full max-w-[440px] overflow-hidden rounded-3xl border border-ink/10 lg:block">
              <img
                src="/images/dejan-portrait-960.jpg"
                srcSet="/images/dejan-portrait-480.jpg 480w, /images/dejan-portrait-960.jpg 960w"
                sizes="440px"
                loading="lazy"
                decoding="async"
                width={960}
                height={1200}
                alt="Portrait of Dejan Krstic, smiling, in a black t-shirt"
                className="aspect-[4/5] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Section id="diagnostic" className="scroll-mt-24 border-t-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <Eyebrow>{STEP1.step}</Eyebrow>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink md:text-[2.5rem]">
              {STEP1.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{STEP1.lead}</p>
            <p className="mt-6 text-2xl font-extrabold tabular-nums tracking-tight text-ink md:text-3xl">
              {STEP1.price}
              <span className="ml-3 text-base font-medium tracking-normal text-ink/60">{STEP1.timeline}</span>
            </p>
            <p className="mt-2 text-sm font-semibold text-ink/80">{STEP1.credit}</p>
          </div>
          <ul className="grid content-start gap-3 border-t-2 border-ink pt-6 lg:border-t-0 lg:pt-0">
            {STEP1.includes.map((item) => (
              <li key={item} className="border-b border-ink/10 pb-3 text-base text-ink/75 last:border-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="program" className="scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <Eyebrow>{STEP2.step}</Eyebrow>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-ink md:text-[2.5rem]">
              {STEP2.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{STEP2.intro}</p>
            <p className="mt-6 text-2xl font-extrabold tabular-nums tracking-tight text-ink md:text-3xl">
              {STEP2.price}
              <span className="ml-3 text-base font-medium tracking-normal text-ink/60">{STEP2.timeline}</span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/75">{STEP2.scale}</p>
            <p className="mt-3 text-sm text-ink/60">{STEP2.travel}</p>
          </div>
          <div className="grid content-start gap-4 border-t-2 border-ink pt-6 lg:border-t-0 lg:pt-0">
            <Eyebrow>What you add</Eyebrow>
            <ul className="grid gap-3">
              {STEP2.buildingBlocks.map((item) => (
                <li key={item} className="border-b border-ink/10 pb-3 text-base text-ink/75 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
            <p className="border-t border-ink/10 pt-4 text-sm font-medium text-ink/80">{STEP2.output}</p>
          </div>
        </div>
      </Section>

      <Section id="path">
        <SectionHead
          eyebrow="The path"
          title={
            <>
              Five stages, from curious to <span className="whitespace-nowrap">AI-native.</span> For you or your whole
              team.
            </>
          }
          lead="Most AI training assumes you already know product or code. I start where you are and teach the next step. Pick a stage to see it."
        />
        <StagePath mode={mode} onModeChange={setMode} active={active} onActiveChange={setActive} />
      </Section>

      <Section id="advisory" className="scroll-mt-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Also available</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink md:text-3xl">{EXECUTIVE_ADVISORY.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-ink/70">{EXECUTIVE_ADVISORY.lead}</p>
            <p className="mt-4 text-lg font-semibold tabular-nums text-ink">{EXECUTIVE_ADVISORY.price}</p>
            <p className="mt-1 text-sm text-ink/60">{EXECUTIVE_ADVISORY.terms}</p>
          </div>
          <div className="max-w-md border-t border-ink/10 pt-6 md:border-t-0 md:pt-0">
            <h3 className="text-lg font-semibold text-ink">Keynotes</h3>
            <p className="mt-2 text-base text-ink/70">
              Conferences, leadership offsites and kickoffs. From €5,000 plus travel.
            </p>
            <Link to="/speaking" className={cn(TEXT_LINK, "mt-4 text-sm")}>
              Speaking <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-8 text-base text-ink/70">{BESPOKE_WORKSHOPS_LINE}</p>
          </div>
        </div>
      </Section>

      <Section id="proof">
        <SectionHead eyebrow="Proof" title="From students who had never written a spec to teams shipping AI." />
        <WorkedWith />
        <div className="mt-8">
          <ClientCases />
        </div>
        {REAL_TESTIMONIALS.length > 0 && (
          <>
            <h3 className="mb-4 mt-12 text-xl font-semibold tracking-tight">What clients say</h3>
            <Testimonials />
          </>
        )}
      </Section>

      <Section id="contact" className="py-24 md:py-40">
        <div className="max-w-3xl">
          <h2 className="text-balance font-display text-[clamp(min(3rem,12.3vw),9vw,6.5rem)] text-ink">
            Start where you are.
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink/75">
            Tell me where your organization is today, and I will tell you the next step, even if it is not with me.
          </p>
          <div className="mt-10">
            <IntroCallLink size="lg" />
          </div>
        </div>
      </Section>
    </PageShell>
  );
};

export default Index;