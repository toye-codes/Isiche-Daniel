import { runFfmpeg } from "./ffmpeg-runner";

async function testFfmpeg() {
  try {
    const result = await runFfmpeg({
      args: ["-version"],
    });

    console.log("FFmpeg is working!");
    console.log(result.stdout);
  } catch (error) {
    console.error("FFmpeg test failed:", error);
  }
}

testFfmpeg();
