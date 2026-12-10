"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playPipSound } from "@/lib/audio";

interface IntroSequenceProps {
  audioEnabled: boolean;
  onFinish: () => void;
}

export function IntroSequence({ audioEnabled, onFinish }: IntroSequenceProps) {
  const [phase, setPhase] = useState<"boot" | "login" | "off">("boot");
  const [memK, setMemK] = useState(0);
  const [bootStep, setBootStep] = useState(0);
  const [username, setUsername] = useState("");
  const [activeField, setActiveField] = useState<"login" | "password" | "done">(
    "login"
  );
  const [passwordCount, setPasswordCount] = useState(0);
  const [status, setStatus] = useState("AWAITING CREDENTIALS");

  const skipRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;
  const audioRef = useRef(audioEnabled);
  audioRef.current = audioEnabled;

  const triggerSkip = useCallback(() => {
    skipRef.current = true;
    onFinishRef.current();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      onFinishRef.current();
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        if (skipRef.current || cancelled) {
          resolve();
          return;
        }
        window.setTimeout(resolve, ms);
      });

    const jitter = () => 80 + Math.floor(Math.random() * 90);

    async function runSequence() {
      playPipSound("boot", audioRef.current);
      setBootStep(1);
      await sleep(420);
      if (cancelled || skipRef.current) return;

      for (let k = 64; k <= 640; k += 64) {
        setMemK(k);
        await sleep(95);
        if (cancelled || skipRef.current) return;
      }

      setBootStep(2);
      await sleep(650);
      if (cancelled || skipRef.current) return;

      setBootStep(3);
      await sleep(700);
      if (cancelled || skipRef.current) return;

      setBootStep(4);
      await sleep(650);
      if (cancelled || skipRef.current) return;
      setBootStep(5);
      await sleep(620);
      if (cancelled || skipRef.current) return;
      setBootStep(6);
      await sleep(680);
      if (cancelled || skipRef.current) return;
      setBootStep(7);
      await sleep(850);
      if (cancelled || skipRef.current) return;

      setPhase("login");
      setActiveField("login");
      await sleep(600);
      if (cancelled || skipRef.current) return;

      for (const char of ["r", "ri", "ris"]) {
        setUsername(char);
        playPipSound("tick", audioRef.current);
        await sleep(jitter());
        if (cancelled || skipRef.current) return;
      }

      await sleep(380);
      if (cancelled || skipRef.current) return;
      setUsername("ri");
      playPipSound("tick", audioRef.current);
      await sleep(140);
      if (cancelled || skipRef.current) return;

      for (const nextText of ["rif", "rifk", "rifki"]) {
        setUsername(nextText);
        playPipSound("tick", audioRef.current);
        await sleep(jitter());
        if (cancelled || skipRef.current) return;
      }

      await sleep(280);
      if (cancelled || skipRef.current) return;
      setActiveField("password");

      for (let count = 1; count <= 9; count += 1) {
        setPasswordCount(count);
        playPipSound("tick", audioRef.current);
        await sleep(jitter());
        if (cancelled || skipRef.current) return;
      }

      setActiveField("done");
      setStatus("CHECKING CREDENTIALS...");
      await sleep(950);
      if (cancelled || skipRef.current) return;

      setStatus("ACCESS GRANTED");
      playPipSound("tab", audioRef.current);
      await sleep(750);
      if (cancelled || skipRef.current) return;

      setPhase("off");
      await sleep(480);
      if (cancelled || skipRef.current) return;

      onFinishRef.current();
    }

    runSequence();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        triggerSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerSkip]);

  return (
    <div
      className={`intro ${phase === "off" ? "phase-off" : ""}`}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;
        triggerSkip();
      }}
    >
      <div className="intro-frame">
        {phase === "boot" ? (
          <div id="boot" className="boot-copy" aria-live="polite">
            <p>PIP-RIFKI SYSTEMS BIOS v4.02</p>
            <p>COPYRIGHT (C) 2026, ADMINISTRATION NODE</p>
            {bootStep >= 1 && (
              <p className="boot-gap">MEMORY TEST : {memK}K OK</p>
            )}
            {bootStep >= 2 && (
              <>
                <p>CPU ................................ OK</p>
                <p>MEMORY BANKS ...................... ONLINE</p>
              </>
            )}
            {bootStep >= 3 && (
              <>
                <p>DISPLAY ADAPTER ................... MONOCHROME</p>
                <p>PHOSPHOR DRIVE .................... READY</p>
              </>
            )}
            {bootStep >= 4 && (
              <>
                <p>PRIMARY ARCHIVE ................... MOUNTED</p>
                <p>LOCAL PROFILE ..................... FOUND</p>
              </>
            )}
            {bootStep >= 5 && (
              <>
                <p>KEYBOARD INTERFACE ................ OK</p>
                <p>AUDIO CIRCUIT ..................... STANDBY</p>
              </>
            )}
            {bootStep >= 6 && (
              <p className="boot-progress">SYSTEM CHECK ................. [ PASS ]</p>
            )}
            {bootStep >= 7 && (
              <p className="boot-gap">Starting administration terminal...</p>
            )}
          </div>
        ) : (
          <div id="login" className="login-bezel">
            <div className="login-inner">
              <p className="login-kicker">ACCESS NODE / 001</p>
              <p className="login-title">ADMINISTRATION TERMINAL</p>

              <div className="login-form" aria-live="polite">
                <div className="login-row">
                  <span className="login-label">LOGIN</span>
                  <div className="box">
                    <span>{username}</span>
                    {activeField === "login" && <span className="cursor" />}
                  </div>
                </div>

                <div className="login-row">
                  <span className="login-label">PASSWORD</span>
                  <div className="box">
                    {Array.from({ length: passwordCount }).map((_, idx) => (
                      <span key={idx} className="sq" />
                    ))}
                    {activeField === "password" && <span className="cursor" />}
                  </div>
                </div>
              </div>

              <p className="login-status" aria-live="polite">
                {status}
              </p>
              <p className="foot">
                CLICK SCREEN OR PRESS ENTER / ESC TO SKIP INTRO
              </p>
            </div>
          </div>
        )}
      </div>

      <button type="button" className="skip-intro" onClick={triggerSkip}>
        SKIP INTRO [ESC]
      </button>
    </div>
  );
}
