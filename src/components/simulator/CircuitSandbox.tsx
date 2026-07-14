"use client";

import React, { useState } from "react";
import { Cpu, Power, Zap, Bell, Lightbulb, Activity, Play, RefreshCw, Sliders, CheckCircle } from "lucide-react";

export function CircuitSandbox() {
  // Simulator State
  const [powerOn, setPowerOn] = useState<boolean>(true);
  const [distanceSensor, setDistanceSensor] = useState<number>(45); // in cm
  const [ledColor, setLedColor] = useState<string>("cyan"); // cyan, red, green, off
  const [servoAngle, setServoAngle] = useState<number>(90); // 0 to 180 deg
  const [buzzerActive, setBuzzerActive] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<string>("obstacle");

  // Handle preset selection
  const applyPreset = (preset: string) => {
    setSelectedPreset(preset);
    if (preset === "obstacle") {
      setDistanceSensor(15);
      setLedColor("red");
      setBuzzerActive(true);
      setServoAngle(45);
    } else if (preset === "clear") {
      setDistanceSensor(120);
      setLedColor("green");
      setBuzzerActive(false);
      setServoAngle(90);
    } else if (preset === "alarm") {
      setDistanceSensor(5);
      setLedColor("red");
      setBuzzerActive(true);
      setServoAngle(180);
    }
  };

  // Handle sensor slider change
  const handleDistanceChange = (val: number) => {
    setDistanceSensor(val);
    if (!powerOn) return;

    if (val < 20) {
      setLedColor("red");
      setBuzzerActive(true);
      setServoAngle(45);
    } else if (val < 60) {
      setLedColor("cyan");
      setBuzzerActive(false);
      setServoAngle(90);
    } else {
      setLedColor("green");
      setBuzzerActive(false);
      setServoAngle(135);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Workbench Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-5 rounded-2xl border border-white/10">
        <div>
          <h3 className="text-lg font-extrabold text-white flex items-center gap-2 font-mono">
            <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span><span className="font-sans font-bold tracking-normal">ARDUINO UNO R3 CIRCUIT LAB</span> (សៀគ្វីពិសោធន៍)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            កែសម្រួលទិន្នន័យ Sensor ចម្ងាយ (Ultrasonic Distance Sensor) ដើម្បីពិនិត្យមើលប្រតិកម្មរបស់អំពូល LED, ម៉ូទ័រ Servo និងសំឡេង Buzzer ភ្លាមៗ។
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPowerOn(!powerOn)}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              powerOn
                ? "bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                : "bg-red-500/20 text-red-400 border border-red-500/40"
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{powerOn ? "POWER ON (5V) • កំពុងដើរ" : "POWER OFF • បិទ"}</span>
          </button>
          <button
            onClick={() => handleDistanceChange(45)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Reset Simulation"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-400 mr-2 flex items-center gap-1 font-mono">
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          គំរូពិសោធន៍លឿន (PRESETS):
        </span>
        <button
          onClick={() => applyPreset("obstacle")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            selectedPreset === "obstacle"
              ? "bg-red-500/20 border-red-500 text-red-300 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
              : "bg-slate-900 border-white/10 text-slate-400 hover:text-white"
          }`}
        >
          🚨 មានឧបសគ្គជិត (15cm) - Alarm ON
        </button>
        <button
          onClick={() => applyPreset("clear")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            selectedPreset === "clear"
              ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
              : "bg-slate-900 border-white/10 text-slate-400 hover:text-white"
          }`}
        >
          🟢 ផ្លូវស្រឡះ (120cm) - Green LED
        </button>
        <button
          onClick={() => applyPreset("alarm")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            selectedPreset === "alarm"
              ? "bg-amber-500/20 border-amber-500 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.3)]"
              : "bg-slate-900 border-white/10 text-slate-400 hover:text-white"
          }`}
        >
          ⚠️ បន្ទាន់ (5cm) - Servo Avoid
        </button>
      </div>

      {/* Main Simulation Bench Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Hardware Visual Bench (Left 7 Cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/30 relative overflow-hidden bg-slate-950/90 shadow-2xl">
          {/* Breadboard Grid pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          {/* Top Voltage Header */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
            <span className="text-xs font-mono font-bold text-slate-400">ROBOCAM_VIRTUAL_BREADBOARD</span>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-emerald-400 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> VCC: {powerOn ? "5.01V" : "0.00V"}
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-cyan-400">CURRENT: {powerOn ? (buzzerActive ? "145mA" : "65mA") : "0mA"}</span>
            </div>
          </div>

          {/* Visual Hardware Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
            {/* Component 1: Arduino UNO MCU Board */}
            <div className="sm:col-span-2 p-5 rounded-2xl bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950 border-2 border-blue-500/50 flex items-center justify-between relative overflow-hidden shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-blue-600/30 border border-blue-400 flex items-center justify-center font-extrabold text-blue-300 font-mono text-xs text-center shadow-inner">
                  UNO R3<br />MCU
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white flex items-center gap-2">
                    <span>Arduino UNO R3 Controller</span>
                    <span className={`w-2 h-2 rounded-full ${powerOn ? "bg-emerald-400 animate-ping" : "bg-red-600"}`} />
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-1">
                    Pin 9: Servo PWM | Pin 10: RGB LED | Pin 11: Buzzer | Pin 12/13: HC-SR04
                  </div>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 font-bold">
                  ATMEGA328P
                </span>
              </div>
            </div>

            {/* Component 2: Ultrasonic Distance Sensor HC-SR04 */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase">Sensor</span>
                  <h4 className="text-sm font-bold text-white">Ultrasonic HC-SR04</h4>
                </div>
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Activity className="w-4 h-4" />
                </div>
              </div>

              {/* Interactive Slider Input */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-400">ចម្ងាយឧបសគ្គ (Distance):</span>
                  <span className="font-bold text-cyan-300">{distanceSensor} cm</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={250}
                  value={distanceSensor}
                  onChange={(e) => handleDistanceChange(Number(e.target.value))}
                  disabled={!powerOn}
                  className="w-full accent-cyan-500 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>5cm (ជិតបំផុត)</span>
                  <span>250cm (ឆ្ងាយ)</span>
                </div>
              </div>
            </div>

            {/* Component 3: RGB LED & Buzzer Alarm Status */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase">Output</span>
                  <h4 className="text-sm font-bold text-white">RGB LED & Buzzer Alarm</h4>
                </div>
                <div className="flex items-center gap-2">
                  <Bell className={`w-4 h-4 ${buzzerActive && powerOn ? "text-red-400 animate-bounce" : "text-slate-600"}`} />
                  <div
                    className={`w-4 h-4 rounded-full border border-white/30 transition-all ${
                      !powerOn
                        ? "bg-slate-800"
                        : ledColor === "red"
                        ? "bg-red-500 shadow-[0_0_15px_#EF4444]"
                        : ledColor === "cyan"
                        ? "bg-cyan-400 shadow-[0_0_15px_#00F0FF]"
                        : "bg-emerald-400 shadow-[0_0_15px_#10B981]"
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-slate-950 p-2 rounded-lg border border-white/5">
                  <span className="text-slate-500 block text-[10px]">LED STATUS:</span>
                  <span className={`font-bold ${!powerOn ? "text-slate-600" : ledColor === "red" ? "text-red-400" : ledColor === "cyan" ? "text-cyan-400" : "text-emerald-400"}`}>
                    {!powerOn ? "OFF" : ledColor.toUpperCase()}
                  </span>
                </div>
                <div className="bg-slate-950 p-2 rounded-lg border border-white/5">
                  <span className="text-slate-500 block text-[10px]">BUZZER:</span>
                  <span className={`font-bold ${!powerOn ? "text-slate-600" : buzzerActive ? "text-red-400" : "text-slate-500"}`}>
                    {!powerOn ? "OFF" : buzzerActive ? "BEEPING 🚨" : "SILENT"}
                  </span>
                </div>
              </div>
            </div>

            {/* Component 4: Servo Motor Actuator */}
            <div className="sm:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-amber-400 font-bold uppercase">Actuator</span>
                <h4 className="text-sm font-bold text-white">Servo SG90 Steering Arm</h4>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">
                  Current Angle: <span className="text-amber-300 font-bold">{powerOn ? `${servoAngle}°` : "0° (OFF)"}</span>
                </p>
              </div>
              
              {/* Visual Servo Angle Dial animation */}
              <div className="relative w-16 h-16 rounded-full bg-slate-950 border-2 border-amber-500/40 flex items-center justify-center">
                <div
                  className="absolute w-6 h-1 bg-amber-400 rounded-full origin-left transition-transform duration-300 shadow-[0_0_8px_#F59E0B]"
                  style={{
                    transform: `rotate(${powerOn ? servoAngle - 90 : 0}deg)`
                  }}
                />
                <div className="w-3 h-3 rounded-full bg-slate-800 border border-amber-400 z-10" />
              </div>
            </div>
          </div>
        </div>

        {/* Live Arduino Code Output Monitor (Right 5 Cols) */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-white/15 bg-slate-950/95 flex flex-col justify-between gap-4 h-full shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-cyan-400">ARDUINO_LIVE_CODE.ino</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                AUTO-COMPILED
              </span>
            </div>

            {/* Code Box */}
            <div className="bg-slate-900 rounded-2xl p-4 font-mono text-xs text-slate-300 overflow-x-auto border border-white/5 space-y-1.5 shadow-inner">
              <div className="text-slate-500">// RoboCam Auto-Generated Logic</div>
              <div><span className="text-purple-400">#include</span> &lt;Servo.h&gt;</div>
              <div className="pt-1"><span className="text-cyan-300">Servo</span> myServo;</div>
              <div><span className="text-cyan-300">int</span> trigPin = 12, echoPin = 13;</div>
              <div><span className="text-cyan-300">int</span> ledPin = 10, buzzerPin = 11;</div>
              <div className="pt-2 text-yellow-300 font-bold">void setup() &#123;</div>
              <div className="pl-4">myServo.attach(9);</div>
              <div className="pl-4">pinMode(trigPin, OUTPUT);</div>
              <div className="pl-4">pinMode(echoPin, INPUT);</div>
              <div>&#125;</div>
              <div className="pt-2 text-yellow-300 font-bold">void loop() &#123;</div>
              <div className="pl-4 text-slate-400">// Sensor reading simulation: {distanceSensor} cm</div>
              <div className="pl-4"><span className="text-cyan-300">int</span> distance = {powerOn ? distanceSensor : 0};</div>
              <div className="pl-4 pt-1 text-emerald-400">if (distance &lt; 20) &#123;</div>
              <div className="pl-8 text-red-300">digitalWrite(buzzerPin, HIGH);</div>
              <div className="pl-8 text-red-300">setColor(255, 0, 0); <span className="text-slate-500">// RED</span></div>
              <div className="pl-8 text-amber-300">myServo.write(45);</div>
              <div className="pl-4 text-emerald-400">&#125; else if (distance &lt; 60) &#123;</div>
              <div className="pl-8">digitalWrite(buzzerPin, LOW);</div>
              <div className="pl-8 text-cyan-300">setColor(0, 240, 255); <span className="text-slate-500">// CYAN</span></div>
              <div className="pl-8 text-amber-300">myServo.write(90);</div>
              <div className="pl-4 text-emerald-400">&#125; else &#123;</div>
              <div className="pl-8">digitalWrite(buzzerPin, LOW);</div>
              <div className="pl-8 text-emerald-300">setColor(0, 255, 0); <span className="text-slate-500">// GREEN</span></div>
              <div className="pl-8 text-amber-300">myServo.write(135);</div>
              <div className="pl-4 text-emerald-400">&#125;</div>
              <div>&#125;</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0" />
            <p className="text-xs text-slate-300 leading-snug">
              សិស្សអាចចម្លង (Copy) កូដនេះទៅដាក់ក្នុង <span className="font-bold text-white">Arduino IDE</span> ដើម្បីបញ្ជាមនុស្សយន្តពិតប្រាកដបាន!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
