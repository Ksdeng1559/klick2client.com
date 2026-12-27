/**
 * Page events for the conversion test.
 *
 * Events are queued in window.dataLayer, the list Google Tag Manager reads. No measurement
 * tool is installed yet, so today nothing leaves the visitor's browser. Before adding one,
 * name it in the privacy notice.
 *
 * Never pass personal details here: the page address and event name are enough, because
 * each headline version has its own address.
 */
export function track(event) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page: location.pathname });
  console.debug('[assessment]', event, location.pathname);
}
