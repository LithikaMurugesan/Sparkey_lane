
import { useContext } from "react";
import { BusinessSettingsContext } from "./businessSettingsContext";

export const useBusinessSettings = () => {
  const context = useContext(BusinessSettingsContext);

  if (!context) {
    throw new Error(
      "useBusinessSettings must be used within BusinessSettingsProvider"
    );
  }

  return context;
};
