const CAMPAIGN_POPUP_STORAGE_KEY = "sy-hotels-campaign-popup-v1";
const CAMPAIGN_POPUP_STATE_EVENT = "sy-hotels:campaign-popup-state";
let isDismissedForCurrentPage = false;

export function isCampaignPopupDismissed() {
  if (isDismissedForCurrentPage) return true;

  try {
    return sessionStorage.getItem(CAMPAIGN_POPUP_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function subscribeToCampaignPopupState(
  onStoreChange: () => void,
) {
  window.addEventListener(CAMPAIGN_POPUP_STATE_EVENT, onStoreChange);

  return () =>
    window.removeEventListener(
      CAMPAIGN_POPUP_STATE_EVENT,
      onStoreChange,
    );
}

export function dismissCampaignPopup() {
  isDismissedForCurrentPage = true;

  try {
    sessionStorage.setItem(CAMPAIGN_POPUP_STORAGE_KEY, "true");
  } catch {
    // Storage may be disabled; the current page still receives the event.
  }

  window.dispatchEvent(new Event(CAMPAIGN_POPUP_STATE_EVENT));
}
