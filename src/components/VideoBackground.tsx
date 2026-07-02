import { useEffect, useRef } from 'react';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;
    const fadeDuration = 0.5;

    const checkTime = () => {
      if (video.duration) {
        const timeRemaining = video.duration - video.currentTime;
        
        if (video.currentTime < fadeDuration) {
          // Fade in
          video.style.opacity = (video.currentTime / fadeDuration).toString();
        } else if (timeRemaining < fadeDuration) {
          // Fade out
          video.style.opacity = (timeRemaining / fadeDuration).toString();
        } else {
          // Fully visible
          video.style.opacity = '1';
        }
      }
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handlePlay = () => {
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(e => console.error("Video play failed", e));
      }, 100);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);

    // Initial play check since autoPlay might already be running
    if (!video.paused) {
      handlePlay();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div 
      className="absolute inset-[auto_0_0_0] z-0 overflow-hidden"
      style={{ top: '300px' }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover"
        style={{ opacity: 0 }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
    </div>
  );
}
