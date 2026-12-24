import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);

// Video 3D (three.js) butuh WebGL pakai kartu grafis. Tanpa ini Chrome memakai mode software:
// sangat lambat dan render gagal "Timeout ... rendering the component initially".
Config.setChromiumOpenGlRenderer("angle");
// Jangan terlalu banyak proses sekaligus untuk adegan 3D; beri waktu lebih untuk frame pertama.
Config.setConcurrency(2);
Config.setDelayRenderTimeoutInMilliseconds(120000);
