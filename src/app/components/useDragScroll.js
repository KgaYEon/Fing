// 가로 스크롤 줄을 마우스로도 움직이게 — 끌기(드래그) + 휠
// 손가락(터치)·트랙패드는 원래대로 움직여요. 끌다가 놓으면 칩이 눌리지 않아요.
import { useEffect, useRef } from 'react';

export default function useDragScroll() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let start = null;
    let moved = false;
    const down = (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; start = { x: e.clientX, left: el.scrollLeft }; moved = false; };
    const move = (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!moved && Math.abs(dx) > 4) { moved = true; el.setPointerCapture?.(e.pointerId); el.style.cursor = 'grabbing'; }
      if (moved) el.scrollLeft = start.left - dx;
    };
    const up = () => { start = null; el.style.cursor = ''; };
    const click = (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } };   // 끌고 난 뒤 클릭은 무시
    const wheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;   // 이미 가로로 굴리면 그대로
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const next = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY));
      if (next === el.scrollLeft) return;   // 끝에 닿으면 페이지가 세로로 내려가게
      e.preventDefault();
      el.scrollLeft = next;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
      el.removeEventListener('wheel', wheel);
    };
  }, []);
  return ref;
}
