import React, { useEffect } from "react";

const balloons = [
  { id: 1, color: "bg-red-500",    size: "w-6 h-6", left: "10%", delay: "0s",   duration: "4s"   },
  { id: 2, color: "bg-blue-400",   size: "w-8 h-8", left: "30%", delay: "0.6s", duration: "5s"   },
  { id: 3, color: "bg-yellow-300", size: "w-5 h-5", left: "50%", delay: "1.2s", duration: "4.5s" },
  { id: 4, color: "bg-pink-400",   size: "w-7 h-7", left: "70%", delay: "0.3s", duration: "5.5s" },
  { id: 5, color: "bg-green-400",  size: "w-6 h-6", left: "90%", delay: "0.9s", duration: "4.2s" },
];

const BalloonAnimation = () => {
  useEffect(() => {
    if (document.getElementById("balloon-styles")) return;
    const style = document.createElement("style");
    style.id = "balloon-styles";
    style.textContent = `
      @keyframes rise {
        0%   { transform: translateY(0)      rotate(-3deg); opacity: 1;   }
        50%  { transform: translateY(-50vh)  rotate( 3deg); opacity: 0.9; }
        100% { transform: translateY(-110vh) rotate(-2deg); opacity: 0;   }
      }
      .balloon-rise {
        position: absolute;
        bottom: -60px;
        animation: rise linear infinite;
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {balloons.map(({ id, color, size, left, delay, duration }) => (
        <div
          key={id}
          className={`${color} ${size} rounded-full balloon-rise`}
          style={{
            left,
            animationDuration: duration,
            animationDelay: delay,
          }}
        />
      ))}
    </div>
  );
};

export default BalloonAnimation;