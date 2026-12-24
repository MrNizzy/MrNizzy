interface SectionHeadingProps {
  id: string;
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  id,
  index,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex items-center gap-1">
          <span className="size-2 rounded-[2px] bg-accent" />
          <span className="size-2 rounded-[2px] bg-iris" />
        </span>
        <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
          {index}
        </span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-[-0.035em] text-fg sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
