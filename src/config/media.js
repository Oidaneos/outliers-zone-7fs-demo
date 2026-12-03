/**
 * Cloud OIDANEOS & YouTube Replay Configuration
 * ---------------------------------------------
 * All source documents and downloadable assets are stored flat inside:
 *   cloud.oidaneos.com -> /outliers-zone-caribbean/
 *
 * Set VITE_CLOUD_BASE_URL in Coolify / .env to the public Nextcloud share URL.
 */

export const YOUTUBE_REPLAY_ID = 'zviWws9NIMw';
export const YOUTUBE_REPLAY_URL = `https://www.youtube.com/watch?v=${YOUTUBE_REPLAY_ID}`;
export const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_REPLAY_ID}?rel=0`;

export const CLOUD_BASE_URL =
  import.meta.env.VITE_CLOUD_BASE_URL ||
  'https://cloud.oidaneos.com/outliers-zone-caribbean';

export function getMediaUrl(filename) {
  if (!filename) return null;
  const base = CLOUD_BASE_URL.replace(/\/+$/, '');
  const cleanFile = encodeURIComponent(filename.replace(/^\/+/, ''));
  return `${base}/${cleanFile}`;
}

export const MEDIA_MANIFEST = {
  // Exact files uploaded in cloud.oidaneos.com/outliers-zone-caribbean
  cloudFiles: {
    curriculumPdf: '[OZC] Licensing Curriculum.pdf',
    playbookCoverPdf: 'The 7 Fs to a Financially Fulfilling Legacy cover-1.PDF',
    playbookPdf: 'The 7 Fs to a Financially Fulfilling Legacy Playbook.PDF',
    assessmentDocx: '7 F ASSESSMENT from the implementation guide.docx',
    techPlatformsDocx: '-OZC- Technology Platforms.docx',
    implementationGuideDocx: 'Playbook Implementation Guide(1).docx',
  },
  videos: {
    m1_letter: YOUTUBE_REPLAY_ID,
    m1_identity: YOUTUBE_REPLAY_ID,
    m1_money: YOUTUBE_REPLAY_ID,
    m2_spiritual: YOUTUBE_REPLAY_ID,
    m2_focus: YOUTUBE_REPLAY_ID,
    m3_intro: YOUTUBE_REPLAY_ID,
    m3_fitness: YOUTUBE_REPLAY_ID,
    m3_recovery: YOUTUBE_REPLAY_ID,
    m3_nutrition: YOUTUBE_REPLAY_ID,
    m3_health_history: YOUTUBE_REPLAY_ID,
    m5_economic_system: YOUTUBE_REPLAY_ID,
    m5_earn: YOUTUBE_REPLAY_ID,
    m5_manage: YOUTUBE_REPLAY_ID,
    m5_invest: YOUTUBE_REPLAY_ID,
  },
  worksheets: {
    m3_fitness: 'The 7 Fs to a Financially Fulfilling Legacy Playbook.PDF',
    m3_recovery: '[OZC] Licensing Curriculum.pdf',
    m5_fire_roadmap: 'The 7 Fs to a Financially Fulfilling Legacy Playbook.PDF',
    m8_legacy_blueprint: 'The 7 Fs to a Financially Fulfilling Legacy Playbook.PDF',
  },
};
