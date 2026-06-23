import { useState, useEffect } from 'react';

/**
 * QRCode 组件 - React 版本
 * 基于 sv-animations 的 QRCode 样式
 * 
 * 样式特点：
 * - 圆角容器 (rounded-lg)
 * - 阴影效果 (shadow)
 * - 支持亮色/暗色模式
 * - 二维码自适应宽度
 * 
 * 使用方式：
 * <QRCode value="https://example.com" size={140} />
 */
export default function QRCode({ value, size = 140 }) {
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    // 使用 qrcode.js 或 API 生成二维码
    // 这里使用 Google Chart API 作为示例
    const encodedValue = encodeURIComponent(value);
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedValue}`;
    setQrDataUrl(url);
  }, [value, size]);

  return (
    <div
      className="qr-code-wrapper"
      style={{
        width: `${size}px`,
        padding: '0',
        borderRadius: '8px',
        background: 'rgba(255, 246, 229, 0.1)',
        boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.08), 0px 2px 2px rgba(0, 0, 0, 0.04)',
      }}
    >
      {qrDataUrl && (
        <img
          src={qrDataUrl}
          alt="QR Code"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '4px',
          }}
        />
      )}
    </div>
  );
}
