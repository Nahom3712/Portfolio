import type { ReactNode } from "react";

interface Props {
  name: string;
  children: ReactNode;
  onClose: () => void;
}

const Alert = ({ name, children, onClose }: Props) => {
  return (
    <div style={{ textAlign: "center" }} id="Something">
      <div
        className="alert alert-primary alert-dismissible fade show"
        style={{
          width: "13%",
          margin: "25px auto",
          boxShadow: "0 0 10px #0ff",
        }}
        id="Spawning"
      >
        {children} {name}!
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onClose}
        ></button>
      </div>
    </div>
  );
};

export default Alert;
