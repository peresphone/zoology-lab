import content from '../content.json'
import MicroscopeSVG from '../components/MicroscopeSVG'
import MagnificationCalculator from '../components/MagnificationCalculator'
import { PageHeader, SectionTitle, SubTitle, Paragraph, Reveal, NumberedList, BulletList, Callout, NextPrev, Card } from '../components/ui'

const c = content.microscopy

export default function Microscopy() {
  return (
    <div>
      <PageHeader eyebrow="بخش ۱" title={c.title} subtitle="اجزا، بزرگ‌نمایی، تنظیم اولیه و روش‌های کار" />

      <Reveal>
        <Card>
          <Paragraph>{c.etymology}</Paragraph>
        </Card>
      </Reveal>

      <SectionTitle>{c.typesTitle}</SectionTitle>
      <Reveal>
        <NumberedList items={c.types} />
      </Reveal>

      <SectionTitle>{c.partsTitle}</SectionTitle>
      <Reveal>
        <MicroscopeSVG />
      </Reveal>

      <SectionTitle>{c.magnificationTitle}</SectionTitle>
      <Reveal>
        <Card className="mb-3">
          <Paragraph>{c.magnificationText}</Paragraph>
          <div className="my-3 rounded-xl bg-[#f3efe4] p-3 text-center dark:bg-white/5">
            <div className="text-[12px] text-slate-600 dark:text-slate-300">{c.formulaLine}</div>
            <div className="mt-1 text-xl font-bold tracking-wider text-lab-800 dark:text-lab-200">{c.formula}</div>
          </div>
          <Paragraph>{c.objectivesText}</Paragraph>
          <BulletList items={c.objectives} className="mt-2" />
          <div className="mt-3">
            <Callout title="بیشترین بزرگ‌نمایی">{c.maxText}</Callout>
          </div>
        </Card>
      </Reveal>
      <Reveal>
        <MagnificationCalculator />
      </Reveal>

      <SectionTitle>{c.setupTitle}</SectionTitle>
      <Reveal>
        <Card>
          <NumberedList items={c.setup} />
        </Card>
      </Reveal>

      <SectionTitle>{c.addMagTitle}</SectionTitle>
      <Reveal>
        <Card>
          <Paragraph>{c.addMagText}</Paragraph>
          <NumberedList items={c.addMag} className="mt-2" />
        </Card>
      </Reveal>

      <SectionTitle>{c.moveTitle}</SectionTitle>
      <Reveal>
        <Card>
          <Paragraph>{c.moveText}</Paragraph>
          <NumberedList items={c.move} className="mt-2" />
        </Card>
      </Reveal>

      <SectionTitle>{c.oilTitle}</SectionTitle>
      <Reveal>
        <Card>
          <Paragraph>{c.oilText}</Paragraph>
          <NumberedList items={c.oilSteps} className="mt-2" />
          <div className="mt-3">
            <Callout tone="clay" title="نتیجه">{c.oilResult}</Callout>
          </div>
        </Card>
      </Reveal>

      <NextPrev />
    </div>
  )
}
