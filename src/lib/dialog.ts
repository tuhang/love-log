let supportsDisplayTransition: boolean | undefined;

/**
 * Runtime probe for discrete display transitions (guards Firefox bug 1882408
 * where CSS.supports returns true even though display does not transition).
 */
export function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

/**
 * Animates a modal <dialog> out cleanly on browsers lacking `overlay` or discrete `display` transitions.
 */
export async function closeTopLayerDialog(
  dialog: HTMLDialogElement,
): Promise<void> {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
}

/**
 * Attaches light-dismiss backdrop click fallback for Safari (where closedBy is not yet supported)
 * and routes `cancel` (Esc / closedby) through closeTopLayerDialog so exit animations stay smooth.
 */
export function bindDialogDismiss(
  dialog: HTMLDialogElement,
  onAfterClose?: () => void,
): () => void {
  const handleCancel = (event: Event) => {
    event.preventDefault();
    void closeTopLayerDialog(dialog);
  };

  const handleClose = () => {
    dialog.removeAttribute("data-closing");
    onAfterClose?.();
  };

  const needsClosedByFallback =
    typeof HTMLDialogElement !== "undefined" &&
    !("closedBy" in HTMLDialogElement.prototype);

  const handleBackdropClick = (event: MouseEvent) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isInside) {
      void closeTopLayerDialog(dialog);
    }
  };

  dialog.addEventListener("cancel", handleCancel);
  dialog.addEventListener("close", handleClose);
  if (needsClosedByFallback) {
    dialog.addEventListener("click", handleBackdropClick);
  }

  return () => {
    dialog.removeEventListener("cancel", handleCancel);
    dialog.removeEventListener("close", handleClose);
    if (needsClosedByFallback) {
      dialog.removeEventListener("click", handleBackdropClick);
    }
  };
}
