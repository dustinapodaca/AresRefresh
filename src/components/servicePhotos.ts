// A real Ares photo for each service, keyed by its capability id (owner, 2026-10-15, after
// gigaenergy.com's phone menu). Used by the phone menu, and by Home's post brief preview (?brief=photos).
// Each with a short description of the photo itself (2026-11-20: Bing reports an empty alt as missing).
export const SERVICE_PHOTOS: Record<string, { src: string; alt: string; position?: string }> = {
  armed: { src: '/images/careers-team.jpg', alt: 'Ares officer at the firing range', position: '55% 40%' },
  unarmed: { src: '/images/officer-portrait.jpg', alt: 'Ares officer with a badge', position: '50% 30%' },
  access: { src: '/images/backbone-officer.jpg', alt: 'Smiling Ares officer in uniform', position: '40% 30%' },
  escort: { src: '/images/market/government-military.webp', alt: 'Radomes on a Space Force base in Colorado', position: '30% 60%' },
  relief: { src: '/images/careers-philosophy.jpg', alt: 'Ares officers at the firing range', position: '50% 55%' },
  vehicle: { src: '/images/mission-vehicle.jpg', alt: 'Ares patrol vehicles', position: '55% 80%' },
};
