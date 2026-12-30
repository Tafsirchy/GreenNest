"use client";

import React, { useEffect, useRef, useState } from "react";

const FALLBACK_PLANT = "/images/alovera.jpg";

const PlantImage = ({ src, alt, className = "", loading = "lazy", ...rest }) => {
  const normalizedSrc = typeof src === "string" ? src : src?.src || FALLBACK_PLANT;
  const [failedSrc, setFailedSrc] = useState(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const imgRef = useRef(null);

  const resolvedSrc =
    normalizedSrc && normalizedSrc !== failedSrc ? normalizedSrc : FALLBACK_PLANT;
  const isLoaded = loadedSrc === resolvedSrc;

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;

    if (img.naturalWidth > 0) {
      const raf = window.requestAnimationFrame(() => setLoadedSrc(resolvedSrc));
      return () => window.cancelAnimationFrame(raf);
    }

    // Image already failed during SSR before React attached onError
    if (normalizedSrc && failedSrc !== normalizedSrc) {
      const raf = window.requestAnimationFrame(() => setFailedSrc(normalizedSrc));
      return () => window.cancelAnimationFrame(raf);
    }
    const raf = window.requestAnimationFrame(() => setLoadedSrc(FALLBACK_PLANT));
    return () => window.cancelAnimationFrame(raf);
  }, [resolvedSrc, normalizedSrc, failedSrc]);

  const handleLoad = () => {
    setLoadedSrc(resolvedSrc);
  };

  const handleError = () => {
    if (normalizedSrc && failedSrc !== normalizedSrc) {
      setFailedSrc(normalizedSrc);
    } else {
      setLoadedSrc(FALLBACK_PLANT);
    }
  };

  return (
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      onLoad={handleLoad}
      onError={handleError}
      className={`${!isLoaded ? "gn-skeleton text-transparent" : ""} ${className}`}
      {...rest}
    />
  );
};

export default PlantImage;
