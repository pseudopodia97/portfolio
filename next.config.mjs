/** @type {import('next').NextConfig} */
// The resume lives in Google Drive. Replace it there with "Manage versions → Upload new
// version" (keeps the same file ID) and /resume serves the new one, no redeploy needed.
// public/Sarthak-Chitade-Resume.pdf is kept only as a fallback if the Drive link ever breaks.
const RESUME_DRIVE_URL =
  "https://drive.google.com/uc?export=download&id=1xJ6-jlAvzUO-t5UO8jo0Wg8eDhw_6KuG";

const nextConfig = {
  async redirects() {
    return [{ source: "/resume", destination: RESUME_DRIVE_URL, permanent: false }];
  },
};

export default nextConfig;
