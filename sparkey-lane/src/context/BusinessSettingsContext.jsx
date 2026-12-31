
import { useEffect, useState } from "react";
import { BusinessSettingsContext } from "./businessSettingsContext";
import { getBusinessSettings } from "../services/businessSettingsService";

const DEFAULT_SETTINGS = {
  whatsappNumber: "919342827474",
  instagramUrl: "https://www.instagram.com/SPARKEY.LANE/",
};

const BusinessSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getBusinessSettings()
      .then((data) => {
        if (isMounted) {
          setSettings(data);
        }
      })
      .catch((error) => {
        console.error(
          "Failed to load business settings:",
          error.message
        );
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <BusinessSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </BusinessSettingsContext.Provider>
  );
};

export default BusinessSettingsProvider;
