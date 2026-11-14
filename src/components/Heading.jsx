/* Two-weight uppercase section heading: thin first line, heavy second line. */
export default function Heading({ light, bold, tone = 'sea', center = false, as: Tag = 'h2', className = '' }) {
  return (
    <Tag
      className={`uppercase leading-[1.05] tracking-tight ${tone === 'white' ? 'text-white' : 'text-sea'} ${
        center ? 'text-center' : ''
      } ${className}`}
    >
      <span className="block text-4xl font-light sm:text-5xl lg:text-[3.5rem]">{light}</span>
      <span className="mt-1 block text-4xl font-extrabold sm:text-5xl lg:text-[3.5rem]">{bold}</span>
    </Tag>
  )
}
