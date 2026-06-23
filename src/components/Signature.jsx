import { useEffect, useRef, useState } from 'react';

/**
 * Signature 手写签名组件 - React 版本
 * 基于 sv-animations 的 Signature 样式
 * 
 * 效果：
 * - 文字逐字手写动画效果
 * - 支持进入视口触发
 * - 可配置字体、颜色、大小
 * 
 * 使用方式：
 * <Signature text="Rich Harris" fontSize={16} color="#1D1D1F" />
 */
export default function Signature({
  text = 'Rich Harris',
  fontSize = 16,
  color = '#1D1D1F',
  once = false,
  inView = true,
  className = '',
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(!inView);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
          setHasAnimated(false);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [inView, once]);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isVisible, hasAnimated]);

  // 将文字拆分为单个字符
  const characters = text.split('');

  return (
    <div
      ref={containerRef}
      className={`signature-container ${className}`}
      style={{
        fontFamily: '"LastoriaBoldRegular", cursive',
        fontSize: `${fontSize}px`,
        color,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      {characters.map((char, index) => (
        <span
          key={index}
          className="signature-char"
          style={{
            display: 'inline-block',
            opacity: hasAnimated ? 1 : 0,
            transform: hasAnimated ? 'translateY(0)' : 'translateY(4px)',
            transition: `opacity 0.3s ease ${index * 0.08}s, transform 0.3s ease ${index * 0.08}s`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}
