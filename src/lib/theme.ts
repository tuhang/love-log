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
 * - If target differs from the OS preference, store it literally.
 * - If target matches the OS preference, remove the stored override so the page follows OS again.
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

export function subscribeColorScheme(
  onChange: (resolved: ColorScheme) => void,
): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  const handleMediaChange = () => {
    // Re-compute rendered scheme without removing any explicit user override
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
