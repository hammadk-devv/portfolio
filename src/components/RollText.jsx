/** Text that rolls to a duplicate of itself when its `.roll-host` parent is hovered. */
const RollText = ({ children }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

export default RollText;
