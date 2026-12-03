
import React from "react";
import "./loader.css";

interface LoaderProps {
  size?: number;
  color?: string;
  text?: string;
  fullScreen?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
  size = 40,
  color = "#b30d04",
  text = "Loading...",
  fullScreen = false,
}) => {
  return (
    <div className={`loader-container ${fullScreen ? "fullscreen" : ""}`}>
      <div
        className="loader-spinner"
        style={{
          width: size,
          height: size,
          borderTopColor: color,
        }}
      />
      {text && <p>{text}</p>}
    </div>
  );
};

export default Loader;
