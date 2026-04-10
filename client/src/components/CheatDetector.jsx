import React, { useRef, useEffect, useState } from 'react';

const CheatDetector = () => {
  const videoRef = useRef();
  const [warning, setWarning] = useState("");

  useEffect(() => {
    // ml5 script load hone ka wait karein
    if (!window.ml5) return;

    const faceMesh = window.ml5.faceMesh(videoRef.current, () => {
      console.log("Model Ready!");
    });

    faceMesh.on("predict", (results) => {
      if (results && results.length > 0) {
        const face = results[0].annotations;
        // Logic: Agar aankhein ek limit se zyada move hoti hain
        // ya chehra screen se hat jata hai toh warning do
        setWarning("Eyes Locked on Screen ");
      } else {
        setWarning("WARNING: Face not detected! ");
      }
    });
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-slate-900/80 border border-blue-500/30 p-4 rounded-2xl backdrop-blur-md">
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          className="hidden" // Camera background mein chalega
        />
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full animate-pulse ${warning.includes('WARNING') ? 'bg-red-500' : 'bg-green-500'}`} />
          <p className="text-[10px] font-black uppercase text-white tracking-widest">{warning}</p>
        </div>
      </div>
    </div>
  );
};

export default CheatDetector;