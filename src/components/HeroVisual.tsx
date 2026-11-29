"use client";

import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Bulb from "./Bulb";

// Spline 런타임은 용량이 커서, 실제로 필요할 때만 불러온다
const Spline = lazy(() => import("@splinetool/react-spline"));

/** Spline 에디터에서 Export → Code → React 로 받은 scene URL (.env.local에 설정) */
const SCENE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE;

/**
 * 히어로 오른쪽 비주얼.
 * - 데스크톱 + 모션 허용 + scene URL이 있으면 Spline 3D를 불러온다.
 * - 로딩 중이거나, 모바일이거나, 불러오기에 실패하면 SVG 전구를 보여준다.
 */
export default function HeroVisual() {
  const reduce = useReducedMotion();
  const [wantsSpline, setWantsSpline] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!SCENE_URL || reduce) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWantsSpline(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  const showSpline = wantsSpline && !failed && SCENE_URL;

  return (
    <div className="relative mx-auto aspect-square w-64 sm:w-80 md:w-full md:max-w-[480px]">
      {/* SVG 전구: 기본 / 로딩 중 / 실패 시 */}
      <div
        className={`absolute inset-[10%] transition-opacity duration-700 ${
          showSpline && loaded ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -18, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-[18%] rounded-full bg-accent/40 blur-3xl" />
          <Bulb />
        </motion.div>
      </div>

      {showSpline && (
        <SplineBoundary onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            >
              <Spline
                scene={SCENE_URL}
                htmlContentMode="none"
                onLoad={() => setLoaded(true)}
                className="h-full w-full"
              />
            </div>
          </Suspense>
        </SplineBoundary>
      )}
    </div>
  );
}

/** Spline 로딩이 실패해도 페이지 전체가 깨지지 않도록 막아 주는 경계 */
class SplineBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}
