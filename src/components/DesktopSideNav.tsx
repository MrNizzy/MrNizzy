import LineSidebar from './reactbits/LineSidebar';

const SECTION_ITEMS = ['Home', 'Experience', 'Selected work', 'Stack', 'Connect'];
const SECTION_HREFS = ['#top', '#experience', '#work', '#stack', '#connect'];

export function DesktopSideNav() {
  return (
    <aside
      aria-label="Section navigation"
      className="hidden xl:block fixed left-4 top-1/2 -translate-y-1/2 z-40"
    >
      <div className="glass-panel w-48 rounded-2xl px-4 py-4">
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle"
        >
          <span className="size-1.5 rounded-[1px] bg-accent" />
          <span className="size-1.5 rounded-[1px] bg-iris" />
          <span className="ml-1">Sections</span>
        </div>
        <LineSidebar
          items={SECTION_ITEMS}
          hrefs={SECTION_HREFS}
          ariaLabel="Section links"
          showIndex={true}
          showMarker={true}
          markerLength={28}
          markerGap={8}
          itemGap={16}
          fontSize={0.92}
          maxShift={14}
          proximityRadius={90}
          falloff="smooth"
          smoothing={110}
          accentColor="#f472b6"
          textColor="#b4b4bb"
          markerColor="rgba(255,255,255,0.22)"
          defaultActive={0}
          className="w-full"
        />
      </div>
    </aside>
  );
}
