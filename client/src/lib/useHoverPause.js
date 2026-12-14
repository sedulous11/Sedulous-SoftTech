import { useRef, useState } from "react";

/*
  Pause an auto-playing element only while someone is actually pointing at it.
  - Counts as hovering only when the mouse really moves over the element. When the
    page scrolls under a resting mouse the element is NOT paused, so sliders and
    rotators keep going as sections arrive on screen.
  - Leaving the element resumes it straight away.
  - Keyboard users pause it while focus is inside (only visible keyboard focus, so a
    mouse click doesn't leave it paused after the pointer has gone).
  Spread `bind` onto the cards or elements that should pause it.
*/
export default function useHoverPause() {
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const on = useRef(false);

  const bind = {
    onPointerMove: (e) => {
      if (e.pointerType !== "mouse" || on.current) return;
      if (e.movementX === 0 && e.movementY === 0) return; // page scrolled under a still mouse
      on.current = true;
      setHovering(true);
    },
    onPointerLeave: () => {
      on.current = false;
      setHovering(false);
    },
    onFocus: (e) => {
      if (e.target.matches?.(":focus-visible")) setFocused(true);
    },
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
    },
  };

  return { paused: hovering || focused, bind };
}
