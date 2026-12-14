import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";

export default function VUMeter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const requestRef = useRef<number>(undefined);
  
  const smoothedLevelRef = useRef(0);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      sourceRef.current.connect(analyserRef.current);
      
      setIsListening(true);
      setError(null);
      drawMeter();
    } catch (err) {
      console.error("Error accessing microphone", err);
      setError("Microphone access denied. Showing simulation.");
      startSimulation();
    }
  };

  const stopListening = () => {
    if (sourceRef.current) {
      sourceRef.current.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    setIsListening(false);
    smoothedLevelRef.current = 0;
    drawStatic();
  };

  const startSimulation = () => {
    setIsListening(true);
    const simulate = () => {
      // Simulate some audio level
      const target = Math.random() * 0.8 + 0.1;
      smoothedLevelRef.current += (target - smoothedLevelRef.current) * 0.1;
      renderFrame(smoothedLevelRef.current);
      requestRef.current = requestAnimationFrame(simulate);
    };
    simulate();
  };

  const drawMeter = () => {
    if (!analyserRef.current) return;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);
    
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }
    const average = sum / dataArray.length;
    const level = Math.min(1, average / 128); // Normalize 0-1
    
    // Smoothing
    smoothedLevelRef.current += (level - smoothedLevelRef.current) * 0.15;
    
    renderFrame(smoothedLevelRef.current);
    
    requestRef.current = requestAnimationFrame(drawMeter);
  };

  const renderFrame = (level: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height - 20;
    const radius = height - 40;

    ctx.clearRect(0, 0, width, height);

    // Draw background
    ctx.fillStyle = "#18181b"; // zinc-900
    ctx.fillRect(0, 0, width, height);
    
    // Draw dial arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 0);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#3f3f46"; // zinc-700
    ctx.stroke();

    // Draw markings
    const numTicks = 20;
    for (let i = 0; i <= numTicks; i++) {
      const angle = Math.PI + (Math.PI * (i / numTicks));
      const innerRadius = i % 5 === 0 ? radius - 15 : radius - 5;
      
      ctx.beginPath();
      ctx.moveTo(
        centerX + innerRadius * Math.cos(angle),
        centerY + innerRadius * Math.sin(angle)
      );
      ctx.lineTo(
        centerX + radius * Math.cos(angle),
        centerY + radius * Math.sin(angle)
      );
      ctx.lineWidth = i % 5 === 0 ? 2 : 1;
      ctx.strokeStyle = i > 15 ? "#ef4444" : "#a1a1aa"; // Red for peaks
      ctx.stroke();
    }

    // Draw Needle
    // Level 0 -> Math.PI
    // Level 1 -> 0 (or slightly less to match arc)
    const angle = Math.PI - (level * Math.PI * 0.8) - (Math.PI * 0.1); 
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(
      centerX + (radius - 5) * Math.cos(angle),
      centerY + (radius - 5) * Math.sin(angle)
    );
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#f59e0b"; // amber-500
    ctx.stroke();

    // Center pin
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#27272a";
    ctx.fill();
    ctx.strokeStyle = "#a1a1aa";
    ctx.lineWidth = 1;
    ctx.stroke();
  };

  const drawStatic = () => {
    renderFrame(0);
  };

  useEffect(() => {
    drawStatic();
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  return (
    <div className="flex flex-col items-center bg-zinc-950 p-6 rounded-2xl border border-zinc-800 shadow-xl max-w-sm mx-auto">
      <div className="mb-4 flex justify-between items-center w-full">
        <span className="font-serif text-zinc-300 text-lg tracking-wide">Signal Monitor</span>
        <button 
          onClick={isListening ? stopListening : startListening}
          className={`p-2 rounded-full transition-colors ${isListening ? 'bg-amber-500/20 text-amber-500' : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'}`}
          title={isListening ? "Stop Monitor" : "Start Monitor"}
        >
          {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
        </button>
      </div>
      
      <div className="relative w-full aspect-[2/1] bg-zinc-900 rounded-lg overflow-hidden border border-zinc-700 shadow-inner">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={200}
          className="w-full h-full object-contain"
        />
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm z-10">
            <p className="text-amber-500 text-xs text-center px-4">{error}</p>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex justify-between w-full text-[10px] uppercase tracking-widest text-zinc-500">
        <span>Analog VU</span>
        <span className={isListening ? "text-amber-500 animate-pulse" : ""}>{isListening ? "Active" : "Standby"}</span>
      </div>
    </div>
  );
}
