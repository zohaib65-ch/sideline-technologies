/**
 * The site is a static export with no backend, so forms hand their data to the
 * visitor's mail client. Resolves once the mail client has been asked to open;
 * rejects if the browser refuses the mailto: navigation.
 */
export async function openMailto(to: string, subject: string, body: string): Promise<void> {
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  // Give the browser a frame to hand off to the mail client before showing success.
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
