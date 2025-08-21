import React from "react";

const RadialGradient = ({ width = 100, height = 100, color = "purple", className = "" }) => {
    const newColor=color=="purple"?"#9747ff":"#3019b2"
  return (
    <div
      className={`absolute ${className}`}
      style={{
        // width: `${width}px`,
        // height: `${height}px`,
        // background: `radial-gradient(circle, ${newColor} 0.6) 0%, ${newColor} 0) 80%)`,
        // borderRadius: "50%",
        filter: "blur(10px)",
        opacity: 0.8,
      }}
    />
  );
};

export default RadialGradient;
