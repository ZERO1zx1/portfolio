export default function SectionHeading({ index, eyebrow, children, note }) {
  return (
    <div className={`section-heading ${note ? "split-heading" : ""} reveal`}>
      <div>
        <p className="section-index">
          {index} / {eyebrow}
        </p>
        {children}
      </div>
      {note && <p className="heading-note">{note}</p>}
    </div>
  );
}
