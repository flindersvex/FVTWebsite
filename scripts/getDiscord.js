// Get Discord invite link using the server widget JSON API
async function getDiscord() {
  const serverID = "1339520907688935528";
  const elements = document.querySelectorAll('[data-discord-invite]');
  try {
    const response = await fetch(`https://discord.com/api/guilds/${serverID}/widget.json`);
    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();

    if (!data.instant_invite) throw new Error("Discord invite unavailable");
    elements.forEach(element => {
      element.href = data.instant_invite;
    });
  } catch (error) {
    console.error('Failed to load Discord invite.', error);
    elements.forEach(element => {
      element.setAttribute("aria-disabled", "true");
      const icon = element.querySelector('img');
      if (icon) icon.src = '/images/symbols/discord_grey.svg';
      element.classList.remove("hover:text-fvt-orange", "hover:bg-orange-950");
      element.classList.add("text-neutral-500", "bg-neutral-900", "border-neutral-800");
      element.setAttribute("title", "Unable to contact Discord API, check out our other socials!");
    });
  }
}
getDiscord();
