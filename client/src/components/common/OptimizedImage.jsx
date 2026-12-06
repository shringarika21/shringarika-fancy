import React, { useState, useRef, useEffect } from 'react';

export default function OptimizedImage({
  src,
  alt = '',
  className = '',
  placeholder = 'blur',
  priority = false,
  fill = false,
  sizes,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority, isInView]);

  // Convert Unsplash URLs to optimized versions
  const getOptimizedSrc = (url) => {
    if (!url) return url;

    // If it's an Unsplash URL, add optimization parameters
    if (url.includes('unsplash.com')) {
      const separator = url.includes('?') ? '&' : '?';
      // Add webp format, auto quality, and reasonable width
      return `${url}${separator}auto=format&fit=crop&fm=webp&q=70`;
    }

    // For Cloudinary URLs, they already support auto format
    if (url.includes('cloudinary.com')) {
      return url.replace('/upload/', '/upload/f_auto,q_auto,w_auto/');
    }

    return url;
  };

  const optimizedSrc = getOptimizedSrc(src);

  // Generate blur placeholder (base64 encoded tiny image)
  const blurDataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={fill ? { width: '100%', height: '100%' } : undefined}
      {...props}
    >
      {/* Blur placeholder */}
      {placeholder === 'blur' && !isLoaded && (
        <div
          className="absolute inset-0 bg-primary/30 animate-pulse"
          style={{
            backgroundImage: `url(${blurDataUrl})`,
            backgroundSize: 'cover',
            filter: 'blur(20px)',
            transform: 'scale(1.1)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Actual image */}
      <img
        src={isInView ? optimizedSrc : undefined}
        alt={alt}
        className={`
          transition-opacity duration-500 ease-out
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
          ${fill ? 'w-full h-full object-cover' : ''}
        `}
        onLoad={() => setIsLoaded(true)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        sizes={sizes}
        {...props}
      />

      {/* Loading skeleton fallback */}
      {!isInView && !priority && (
        <div className="absolute inset-0 skeleton bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30" aria-hidden="true" />
      )}
    </div>
  );
}