import React, { useEffect, useState } from "react";

export const IndianTime = () => {
  const [count, setCount] = useState("");
  const updateTime = () => {
    setCount(new Date().toLocaleTimeString("en-IN",));
  };



  useEffect(() => {
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

























  return (
    <div className="bg-gray-200 font-extrabold text-4xl text-blue-700">
      {count}
    </div>
  );
};
export default IndianTime