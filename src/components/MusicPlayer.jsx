import { useEffect, useRef } from "react";
import { MusicSore } from "../assets";

function MusicPlayer() {
  const audioRef = useRef(null);

  useEffect(() => {
    const startMusic = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.2;

        audioRef.current.play().catch(() => {});

        // Fade in
        let volume = 0.2;
        const fade = setInterval(() => {
            if (!audioRef.current) {
                clearInterval(fade);
                return;
            }

            if (volume < 0.6) {
                volume += 0.02;
                audioRef.current.volume = volume;
            } else {
                clearInterval(fade);
            }
        }, 200);

        window.removeEventListener("click", startMusic);
        window.removeEventListener("touchstart", startMusic);
      }
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, []);

  return (
    <audio
      id="bg-music"
      ref={audioRef}
      src={MusicSore}
      controls
      loop
    />
  );
}

export default MusicPlayer;