
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { getPublicSettings } from "@/services/settings.service";

import type { PublicSettings } from "@/types/settings";

interface PublicSettingsContextValue {
  settings: PublicSettings | null;
  isLoading: boolean;
  error: string | null;
  refreshSettings: () => Promise<void>;
}

const PublicSettingsContext =
  createContext<PublicSettingsContextValue | undefined>(undefined);

export function PublicSettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<PublicSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSettings = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getPublicSettings();

      setSettings(response.data.settings);
    } catch {
      setError("Unable to load company information.");

      setSettings(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        const response = await getPublicSettings();

        if (isMounted) {
          setSettings(response.data.settings);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load company information.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PublicSettingsContext.Provider
      value={{
        settings,
        isLoading,
        error,
        refreshSettings,
      }}
    >
      {children}
    </PublicSettingsContext.Provider>
  );
}

export function usePublicSettings() {
  const context = useContext(PublicSettingsContext);

  if (!context) {
    throw new Error(
      "usePublicSettings must be used within PublicSettingsProvider.",
    );
  }

  return context;
}
