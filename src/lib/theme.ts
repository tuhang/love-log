export type ColorScheme = "light" | "dark";
export type MetaColorScheme = ColorScheme | "light dark";

const STORAGE_KEY = "color-scheme";

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

export function getSystemScheme(): ColorScheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getStoredScheme(): ColorScheme | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    return null;
  }
}

export function getResolvedScheme(): ColorScheme {
  return getStoredScheme() ?? getSystemScheme();
}

export function applyMetaScheme(scheme: MetaColorScheme): void {
  const meta = getMetaElement();
  if (meta) {
    meta.content = scheme;
  }
}

/**
 * Two-state toggle following modern-web-guidance `dark-mode-toggle`:
 * - Target is the opposite of the currently rendered scheme.
 * - If target differs from OS preference, store it literally.
 * - If target matches OS preference, remove the stored value so the site follows OS again.
 * - Never retroactively clear a stored preference when OS scheme changes.
 */
export function toggleColorScheme(): ColorScheme {
  const rendered = getResolvedScheme();
  const target: ColorScheme = rendered === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  if (target !== system) {
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Still apply to page even when storage is blocked
    }
    applyMetaScheme(target);
  } else {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    applyMetaScheme("light dark");
  }

  return target;
}

/**
 * Wraps the theme toggle in a circular ripple View Transition originating from the trigger button,
 * degrading immediately when `document.startViewTransition` is unsupported or reduced motion is requested.
 */
export function toggleColorSchemeWithTransition(
  originEl: HTMLElement | null,
  onThemeCommitted: (next: ColorScheme) => void,
): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
    };
  };

  if (reduced || typeof doc.startViewTransition !== "function") {
    onThemeCommitted(toggleColorScheme());
    return;
  }

  const rect = originEl?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
  const y = rect ? rect.top + rect.height / 2 : 32;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = doc.startViewTransition(() => {
    onThemeCommitted(toggleColorScheme());
  });

  void transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
}

export function subscribeColorScheme(
  onChange: (resolved: ColorScheme) => void,
): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  const handleMediaChange = () => {
    onChange(getResolvedScheme());
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    const stored = getStoredScheme();
    applyMetaScheme(stored ?? "light dark");
    onChange(getResolvedScheme());
  };

  mq.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    mq.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorage);
  };
}
