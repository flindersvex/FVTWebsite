// disallow local deployments from sending analytics
if (["www.flindersvex.com", "flindersvex.com"].includes(location.hostname)) {
  const measurementId = "G-T1HG2XD614";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId); // Sends the initial page_view.

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);

  document.addEventListener("click", (event) => {
    // remove href unless loaded
    const control = event.target.closest("a[href][data-track-event], button[data-track-event]");
    if (!control || event.defaultPrevented) return;

    const { trackEvent, trackLocation, trackTarget } = control.dataset;
    const params = { click_location: trackLocation };
    if (trackTarget) params.click_target = trackTarget;
    window.gtag("event", trackEvent, params);
  });
}
