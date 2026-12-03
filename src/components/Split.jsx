// Headline whose words can be animated individually without mutating the DOM.
export default function Split({ as: Tag = 'h2', text, ...rest }) {
  return (
    <Tag aria-label={text} data-split="" {...rest}>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="split-w" aria-hidden="true"><span className="split-i">{w}</span></span>
          {' '}
        </span>
      ))}
    </Tag>
  );
}
