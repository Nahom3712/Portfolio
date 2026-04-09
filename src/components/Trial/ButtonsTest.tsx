import { useState, type ReactNode } from "react";

interface Props {
  color?: string;
  children: ReactNode;
}

const ButtonsTest = ({ color = "light", children }: Props) => {
  let [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <>
      <div className="text-center">
        <button
          className={"btn btn-" + color + " me-5"}
          style={{ border: "2px solid #0ff", boxShadow: "0 0 10px #0ff" }}
          onClick={() => {
            setSelectedIndex(++selectedIndex);
          }}
        >
          {children}
        </button>
        {selectedIndex}
      </div>
    </>
  );
};

export default ButtonsTest;
