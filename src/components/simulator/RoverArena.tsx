"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, Plus, Trash2, Terminal, AlertCircle, Sparkles, Check, ArrowUp, RotateCw, ShieldAlert, Zap } from "lucide-react";

interface CommandBlock {
  id: string;
  type: "move" | "turnRight" | "turnLeft" | "obstacleCheck" | "ledGlow";
  label: string;
  value?: number;
}

export function RoverArena() {
  // Command Program List
  const [commands, setCommands] = useState<CommandBlock[]>([
    { id: "1", type: "move", label: "ទៅមុខ (Move Forward)", value: 80 },
    { id: "2", type: "obstacleCheck", label: "ពិនិត្យឧបសគ្គ (If Obstacle Near)", value: 30 },
    { id: "3", type: "turnRight", label: "បត់ស្តាំ (Turn Right)", value: 90 },
    { id: "4", type: "move", label: "ទៅមុខ (Move Forward)", value: 100 },
    { id: "5", type: "ledGlow", label: "បើកភ្លើង LED (Glow Neon)", value: 1 }
  ]);

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentCmdIndex, setCurrentCmdIndex] = useState<number>(-1);
  const [roverState, setRoverState] = useState<{ x: number; y: number; angle: number; status: string; led: boolean }>({
    x: 80,
    y: 280,
    angle: 0,
    status: "STANDBY • រង់ចាំបញ្ជា",
    led: false,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Available tool blocks
  const availableBlocks: { type: CommandBlock["type"]; label: string; defaultVal: number }[] = [
    { type: "move", label: "ទៅមុខ (Move Forward)", defaultVal: 70 },
    { type: "turnRight", label: "បត់ស្តាំ (Turn Right 90°)", defaultVal: 90 },
    { type: "turnLeft", label: "បត់ឆ្វេង (Turn Left 90°)", defaultVal: 90 },
    { type: "obstacleCheck", label: "ពិនិត្យឧបសគ្គ (Check Obstacle)", defaultVal: 30 },
    { type: "ledGlow", label: "បើកភ្លើង LED (Glow Cyan)", defaultVal: 1 },
  ];

  const addCommand = (block: { type: CommandBlock["type"]; label: string; defaultVal: number }) => {
    if (isRunning) return;
    setCommands([...commands, { id: Date.now().toString(), type: block.type, label: block.label, value: block.defaultVal }]);
  };

  const removeCommand = (id: string) => {
    if (isRunning) return;
    setCommands(commands.filter((c) => c.id !== id));
  };

  // Reset Rover
  const resetSimulation = () => {
    setIsRunning(false);
    setCurrentCmdIndex(-1);
    setRoverState({
      x: 80,
      y: 280,
      angle: 0,
      status: "STANDBY • រង់ចាំបញ្ជា",
      led: false,
    });
  };

  // Draw Arena & Rover on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = "#0B0F19";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines
    ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw Obstacle Blocks (Red Walls)
    const obstacles = [
      { x: 220, y: 240, w: 40, h: 80 },
      { x: 360, y: 120, w: 80, h: 40 },
    ];
    ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
    ctx.strokeStyle = "#EF4444";
    ctx.lineWidth = 2;
    obstacles.forEach((obs) => {
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
      // Warning diagonal stripes
      ctx.fillStyle = "#EF4444";
      ctx.font = "10px monospace";
      ctx.fillText("WALL", obs.x + 8, obs.y + 24);
      ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
    });

    // Draw Start Zone & Goal Zone
    ctx.fillStyle = "rgba(16, 185, 129, 0.15)";
    ctx.strokeStyle = "#10B981";
    ctx.strokeRect(40, 240, 80, 80);
    ctx.fillStyle = "#10B981";
    ctx.font = "10px font-mono";
    ctx.fillText("START", 64, 284);

    ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
    ctx.strokeStyle = "#00F0FF";
    ctx.strokeRect(460, 100, 80, 80);
    ctx.fillStyle = "#00F0FF";
    ctx.fillText("GOAL 🚩", 484, 144);

    // Draw Rover Body
    ctx.save();
    ctx.translate(roverState.x, roverState.y);
    ctx.rotate((roverState.angle * Math.PI) / 180);

    // Rover Shadow/Glow
    if (roverState.led) {
      ctx.shadowColor = "#00F0FF";
      ctx.shadowBlur = 20;
    }

    // Chassis
    ctx.fillStyle = "#1E293B";
    ctx.strokeStyle = roverState.led ? "#00F0FF" : "#38BDF8";
    ctx.lineWidth = 2.5;
    ctx.fillRect(-20, -15, 40, 30);
    ctx.strokeRect(-20, -15, 40, 30);

    // Wheels
    ctx.fillStyle = "#0A0E1A";
    ctx.fillRect(-18, -19, 12, 4);
    ctx.fillRect(8, -19, 12, 4);
    ctx.fillRect(-18, 15, 12, 4);
    ctx.fillRect(8, 15, 12, 4);

    // Directional Arrow & LED Headlight
    ctx.fillStyle = roverState.led ? "#00F0FF" : "#E2E8F0";
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(6, -8);
    ctx.lineTo(6, 8);
    ctx.closePath();
    ctx.fill();

    // Ultrasonic Sensor Cone (Sonar Pulse line)
    ctx.strokeStyle = "rgba(0, 240, 255, 0.35)";
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(60, -20);
    ctx.arc(20, 0, 45, -0.4, 0.4);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }, [roverState]);

  // Run Program Execution Loop
  const runSimulation = async () => {
    if (isRunning || commands.length === 0) return;
    setIsRunning(true);
    let currentX = 80;
    let currentY = 280;
    let currentAngle = 0;
    let currentLed = false;

    setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: "RUNNING • កំពុងដំណើរការ", led: currentLed });

    for (let i = 0; i < commands.length; i++) {
      setCurrentCmdIndex(i);
      const cmd = commands[i];

      if (cmd.type === "move") {
        const dist = cmd.value || 60;
        const steps = 15;
        const stepDist = dist / steps;
        for (let s = 0; s < steps; s++) {
          await new Promise((r) => setTimeout(r, 45));
          currentX += stepDist * Math.cos((currentAngle * Math.PI) / 180);
          currentY += stepDist * Math.sin((currentAngle * Math.PI) / 180);
          setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: `MOVING • ${Math.round(currentX)}, ${Math.round(currentY)}`, led: currentLed });
        }
      } else if (cmd.type === "turnRight") {
        const targetAngle = currentAngle + (cmd.value || 90);
        const steps = 10;
        const stepAngle = (targetAngle - currentAngle) / steps;
        for (let s = 0; s < steps; s++) {
          await new Promise((r) => setTimeout(r, 35));
          currentAngle += stepAngle;
          setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: `TURNING RIGHT • ${Math.round(currentAngle)}°`, led: currentLed });
        }
      } else if (cmd.type === "turnLeft") {
        const targetAngle = currentAngle - (cmd.value || 90);
        const steps = 10;
        const stepAngle = (targetAngle - currentAngle) / steps;
        for (let s = 0; s < steps; s++) {
          await new Promise((r) => setTimeout(r, 35));
          currentAngle += stepAngle;
          setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: `TURNING LEFT • ${Math.round(currentAngle)}°`, led: currentLed });
        }
      } else if (cmd.type === "obstacleCheck") {
        setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: "SCANNING OBSTACLE... 📡", led: currentLed });
        await new Promise((r) => setTimeout(r, 600));
      } else if (cmd.type === "ledGlow") {
        currentLed = true;
        setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: "NEON LED ON ✨", led: currentLed });
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    setRoverState({ x: currentX, y: currentY, angle: currentAngle, status: "MISSION COMPLETED 🏁", led: currentLed });
    setIsRunning(false);
    setCurrentCmdIndex(-1);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-5 rounded-2xl border border-white/10">
        <div>
          <h3 className="text-lg font-extrabold text-white flex items-center gap-2 font-mono">
            <Terminal className="w-5 h-5 text-purple-400 animate-pulse" />
            <span><span className="font-sans font-bold tracking-normal">ROBOCAM ROVER VISUAL BLOCK ARENA</span> (កន្លែងបញ្ជារ៉ូបូ)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            រៀបចំប្លុកបញ្ជា (Block Commands) នៅខាងឆ្វេង ហើយចុច "ដំណើរការ Robot" ដើម្បីមើលរថយន្តរ៉ូបូធ្វើចលនាលើតារាង 2D Canvas!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runSimulation}
            disabled={isRunning || commands.length === 0}
            className={`px-6 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg transition-all ${
              isRunning || commands.length === 0
                ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/30 hover:scale-105"
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isRunning ? "កំពុងដំណើរការ..." : "ដំណើរការ Robot (RUN)"}</span>
          </button>
          <button
            onClick={resetSimulation}
            disabled={isRunning}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>កំណត់ឡើងវិញ (Reset)</span>
          </button>
        </div>
      </div>

      {/* Main Block Editor vs Arena Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Toolbox & Block Code Editor (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Toolbox Available Blocks */}
          <div className="glass-card rounded-3xl p-5 border border-white/10">
            <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              ប្រអប់ប្លុកបញ្ជា (Click to Add):
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {availableBlocks.map((blk, idx) => (
                <button
                  key={idx}
                  onClick={() => addCommand(blk)}
                  disabled={isRunning}
                  className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/50 text-left transition-all flex items-center justify-between group"
                >
                  <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300">{blk.label}</span>
                  <Plus className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Active Command List */}
          <div className="glass-panel rounded-3xl p-5 border border-purple-500/30 shadow-xl min-h-[300px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="text-xs font-mono font-bold text-white">
                  លំដាប់កូដបញ្ជា (ROVER LOGIC LIST) • [{commands.length} BLOCKS]
                </span>
                {commands.length > 0 && (
                  <button
                    onClick={() => !isRunning && setCommands([])}
                    className="text-[10px] text-red-400 hover:text-red-300 flex items-center gap-1 font-mono"
                  >
                    <Trash2 className="w-3 h-3" /> Clear All
                  </button>
                )}
              </div>

              <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                {commands.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-xs border border-dashed border-white/10 rounded-2xl">
                    ពុំទាន់មានប្លុកបញ្ជានៅឡើយទេ។ <br /> ចុចលើប្រអប់ប្លុកខាងលើដើម្បីបន្ថែមលំដាប់បញ្ជា!
                  </div>
                ) : (
                  commands.map((cmd, idx) => {
                    const isCurrent = idx === currentCmdIndex;
                    return (
                      <div
                        key={cmd.id}
                        className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                          isCurrent
                            ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 scale-[1.02] shadow-[0_0_15px_rgba(0,240,255,0.2)] animate-pulse"
                            : "bg-slate-900 border-white/10 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-slate-800 text-[10px] font-mono flex items-center justify-center font-bold text-slate-400 shrink-0">
                            {idx + 1}
                          </span>
                          <div>
                            <div className="text-xs font-bold leading-none">{cmd.label}</div>
                            {cmd.value && (
                              <div className="text-[10px] font-mono text-slate-400 mt-1">
                                {cmd.type === "move" ? `Distance: ${cmd.value}px` : cmd.type.includes("turn") ? `Angle: ${cmd.value}°` : "Sonar Scan"}
                              </div>
                            )}
                          </div>
                        </div>
                        {!isRunning && (
                          <button
                            onClick={() => removeCommand(cmd.id)}
                            className="text-slate-500 hover:text-red-400 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>BATTERY: 98% ⚡</span>
              <span>CONNECTION: 2.4GHz RF</span>
            </div>
          </div>
        </div>

        {/* Right Canvas Arena (7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 border border-cyan-500/30 flex flex-col items-center gap-4 shadow-2xl bg-slate-950/95">
          <div className="w-full flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs font-mono font-bold text-cyan-400">2D_CANVAS_VIRTUAL_TEST_TRACK</span>
            <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-300 font-bold">
              STATUS: {roverState.status}
            </span>
          </div>

          {/* HTML5 Canvas */}
          <div className="relative w-full overflow-hidden rounded-2xl border-2 border-slate-800 bg-[#0B0F19] flex justify-center shadow-inner">
            <canvas
              ref={canvasRef}
              width={600}
              height={380}
              className="max-w-full h-auto rounded-xl"
            />
          </div>

          {/* Telemetry Footer */}
          <div className="w-full grid grid-cols-3 gap-3 text-xs font-mono text-center">
            <div className="bg-slate-900 p-2.5 rounded-xl border border-white/5">
              <span className="text-slate-500 block text-[10px]">POS X:</span>
              <span className="font-bold text-white">{Math.round(roverState.x)} px</span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-xl border border-white/5">
              <span className="text-slate-500 block text-[10px]">POS Y:</span>
              <span className="font-bold text-white">{Math.round(roverState.y)} px</span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-xl border border-white/5">
              <span className="text-slate-500 block text-[10px]">HEADING:</span>
              <span className="font-bold text-cyan-400">{Math.round(roverState.angle)}°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
