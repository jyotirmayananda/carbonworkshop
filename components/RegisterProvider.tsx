"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type RegisterContextValue = {
  open: boolean;
  openRegister: () => void;
  closeRegister: () => void;
};

const RegisterContext = createContext<RegisterContextValue | null>(null);

function isRegisterLink(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const link = target.closest("a[href='#register'], a[href='/#register']");
  return Boolean(link);
}

export function RegisterProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openRegister = useCallback(() => setOpen(true), []);
  const closeRegister = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#register") {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!isRegisterLink(event.target)) return;
      event.preventDefault();
      openRegister();
    }

    function onHashChange() {
      if (window.location.hash === "#register") openRegister();
    }

    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);
    if (window.location.hash === "#register") openRegister();

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [openRegister]);

  const value = useMemo(
    () => ({ open, openRegister, closeRegister }),
    [open, openRegister, closeRegister],
  );

  return (
    <RegisterContext.Provider value={value}>{children}</RegisterContext.Provider>
  );
}

export function useRegister() {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error("useRegister must be used within RegisterProvider.");
  }
  return context;
}
