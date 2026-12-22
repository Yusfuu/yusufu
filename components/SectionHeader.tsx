export function SectionHeader({ id, heading }: { id: string; heading: string }) {
  return <h2 className='section-heading' id={id}>{heading}</h2>;
}
