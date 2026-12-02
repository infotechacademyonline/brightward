import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionIntro, SectionLabel } from "@/components/ui/section-intro";
import { Button, ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, CardLink, IconTile, LinkArrow } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import { Field } from "@/components/ui/field";
import {
  Consent,
  Fieldset,
  Input,
  Option,
  Select,
  Textarea,
} from "@/components/ui/input";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PlaceholderBlock } from "@/components/ui/placeholder-block";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { StatBlock, StatsPending } from "@/components/sections/stat-block";
import { StoryCard } from "@/components/sections/story-card";
import { LogoWall } from "@/components/sections/logo-wall";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Every component, in every state, on one page, so this can be compared side
 * by side with the Claude Design canvas in `docs/design/`.
 *
 * Not public. It is a build tool, and a 404 in production is the simplest
 * honest answer. Vercel previews still get it, which is where review happens.
 */
function isAvailable() {
  if (process.env.NODE_ENV !== "production") return true;
  return process.env.VERCEL_ENV === "preview";
}

function Row({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5 border-t border-border pt-8">
      <h2 className="font-head text-xl font-bold">{title}</h2>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </section>
  );
}

export default async function DesignSystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (!isAvailable()) notFound();

  return (
    <Section className="pt-36">
      <Wrap className="flex flex-col gap-12">
        <SectionIntro
          level="h1"
          label="Internal"
          heading="Design system"
          intro="Every component and state. Not indexed, and not reachable in production."
        />

        <Row title="Buttons: variants">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="donate" noArrow>
            Donate
          </Button>
          <Button disabled>Disabled</Button>
          <ButtonLink href="/get-help">As a link</ButtonLink>
        </Row>

        <Row title="Buttons: sizes">
          <Button size="md">Medium, 50px</Button>
          <Button size="lg">Large, 58px</Button>
          <Button size="lg" noArrow>
            No arrow
          </Button>
        </Row>

        <div className="on-ink flex flex-wrap gap-4 rounded-panel bg-navy p-8">
          <Button variant="light">On navy, light</Button>
          <Button variant="outlineLight">On navy, outline</Button>
          <Button variant="donate" noArrow>
            On navy, donate
          </Button>
          <LinkArrow>Link arrow on navy</LinkArrow>
        </div>

        <Row title="Type scale">
          <div className="flex w-full flex-col gap-3">
            <p className="type-display">Display</p>
            <p className="type-h1">Heading 1</p>
            <p className="type-h2">Heading 2</p>
            <p className="type-h3">Heading 3</p>
            <p className="type-h4">Heading 4</p>
            <p className="type-lead">Lead paragraph</p>
            <p>Body copy at the default size.</p>
            <p className="type-small text-muted">Small, muted.</p>
          </div>
        </Row>

        <Row title="Section label and intro">
          <div className="flex w-full flex-col gap-8">
            <SectionLabel>Section label</SectionLabel>
            <SectionIntro
              label="Why we exist"
              heading="A heading with an intro"
              intro="The intro sits under the heading and never runs wider than about 62 characters."
            />
          </div>
        </Row>

        <Row title="Cards">
          <Card className="w-72">
            <p className="font-semibold">Plain card</p>
            <p className="text-muted">Border, no lift.</p>
          </Card>
          <CardLink href="/programs" className="w-72">
            <IconTile>
              <Icon name="GraduationCap" />
            </IconTile>
            <h3 className="type-h3">Card link</h3>
            <p className="text-muted">Lifts 4px on hover, arrow slides.</p>
            <LinkArrow>Read more</LinkArrow>
          </CardLink>
        </Row>

        <Row title="Chips">
          <ul className="flex flex-wrap gap-3">
            <Chip>Cybersecurity</Chip>
            <Chip>Cloud computing</Chip>
            <Chip>Data analytics</Chip>
          </ul>
        </Row>

        <Row title="Breadcrumbs">
          <Breadcrumbs
            items={[
              { href: "/", name: "Home" },
              { href: "/programs", name: "Programs" },
              { name: "Certification support" },
            ]}
          />
        </Row>

        <Row title="Form controls">
          <div className="grid w-full gap-5 sm:grid-cols-2">
            <Field id="ds-first" label="First name" required>
              {({ describedBy }) => (
                <Input id="ds-first" aria-describedby={describedBy} />
              )}
            </Field>

            <Field
              id="ds-phone"
              label="Phone number"
              required
              helper="We'll call or text you about next steps."
            >
              {({ describedBy }) => (
                <Input
                  id="ds-phone"
                  type="tel"
                  aria-describedby={describedBy}
                />
              )}
            </Field>

            <Field
              id="ds-email"
              label="Email address"
              required
              error="Please enter a valid email, like name@example.com."
            >
              {({ describedBy }) => (
                <Input
                  id="ds-email"
                  type="email"
                  defaultValue="not-an-email"
                  aria-invalid
                  aria-describedby={describedBy}
                />
              )}
            </Field>

            <Field id="ds-state" label="State" required>
              {({ describedBy }) => (
                <Select
                  id="ds-state"
                  aria-describedby={describedBy}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose a state
                  </option>
                  <option value="TX">Texas</option>
                </Select>
              )}
            </Field>

            <Field id="ds-message" label="Anything else?" full>
              {({ describedBy }) => (
                <Textarea id="ds-message" aria-describedby={describedBy} />
              )}
            </Field>

            <Fieldset legend="How much tech experience do you have?">
              <div className="grid gap-1">
                <Option type="radio" name="ds-exp" label="None yet" />
                <Option type="radio" name="ds-exp" label="Some on my own" />
                <Option
                  type="radio"
                  name="ds-exp"
                  label="I've taken a course"
                />
              </div>
            </Fieldset>

            <Fieldset legend="What would help you most?">
              <div className="grid gap-1">
                <Option
                  type="checkbox"
                  name="ds-need"
                  label="Help paying for training"
                />
                <Option
                  type="checkbox"
                  name="ds-need"
                  label="A laptop or internet"
                />
                <Option type="checkbox" name="ds-need" label="A mentor" />
              </div>
            </Fieldset>

            <div className="sm:col-span-2">
              <Consent label="I agree that Brightward can contact me about programs." />
            </div>
          </div>
        </Row>

        <Row title="FAQ accordion">
          <Accordion className="w-full">
            <AccordionItem value="cost" question="Does it cost anything?">
              <p>
                Many of our programs are free or low-cost for people who
                qualify.
              </p>
            </AccordionItem>
            <AccordionItem
              value="experience"
              question="Do I need tech experience?"
            >
              <p>No. Some programs are for complete beginners.</p>
            </AccordionItem>
          </Accordion>
        </Row>

        <Row title="Placeholders">
          <PlaceholderBlock className="max-w-md">
            {
              "[[ADD: real learner stories, with written permission and a real photo.]]"
            }
          </PlaceholderBlock>
          <PhotoSlot
            describe="Two learners working through a lab together at a computer"
            className="w-72"
          />
        </Row>

        <Row title="Stats: real numbers, and the state we are actually in">
          <div className="grid w-full gap-8 sm:grid-cols-3">
            <StatBlock value={128} label="learners enrolled" />
            <StatBlock value={64} label="certifications earned" />
            <div className="sm:col-span-3">
              <StatsPending>
                We&apos;re a new organization. Our first results will be
                published here after our first group of learners finishes.
              </StatsPending>
            </div>
          </div>
        </Row>

        <Row title="Story card: not on any live page until stories are real">
          <StoryCard
            className="w-80"
            name="First name"
            outcome="Job title or certification"
            quote="Two or three sentences in the learner's own words."
            photoDescription="Portrait of the learner, with their consent"
          />
        </Row>

        <Row title="Logo wall: empty state, which is the current state">
          <LogoWall
            className="w-full"
            partners={[]}
            emptyNote={
              "[[ADD: only real partners who have agreed to be listed. Hide this section until you have at least 4.]]"
            }
          />
        </Row>

        <Row title="Buttons in a row collapse to full width on phones">
          <ButtonRow>
            <ButtonLink href="/get-help" size="lg">
              Get started
            </ButtonLink>
            <ButtonLink href="/donate" variant="secondary" size="lg">
              Support our work
            </ButtonLink>
          </ButtonRow>
        </Row>
      </Wrap>
    </Section>
  );
}
