"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { enhanceImage } from "@/utils/imageEnhancer";

interface ImageEditorModalProps {
  imageSrc: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (editedImageDataUrl: string) => void;
}

export default function ImageEditorModal({
  imageSrc,
  isOpen,
  onClose,
  onSave,
}: ImageEditorModalProps) {
  const [currentSrc, setCurrentSrc] = useState(imageSrc);
  const [zoom, setZoom] = useState(0.3);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [brightness, setBrightness] = useState(100); // 50 - 150 %
  const [contrast, setContrast] = useState(100); // 50 - 150 %
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Update currentSrc when modal opens with new imageSrc
  useEffect(() => {
    if (isOpen) {
      setCurrentSrc(imageSrc);
      setZoom(0.3);
      setRotation(0);
      setPan({ x: 0, y: 0 });
      setBrightness(100);
      setContrast(100);
    }
  }, [imageSrc, isOpen]);

  // Load Image element
  useEffect(() => {
    if (!currentSrc) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgRef.current = img;
      renderCanvas();
    };
    img.src = currentSrc;
  }, [currentSrc]);

  // Render preview onto Canvas
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 300;
    const height = 330; // 10:11 ratio matching ID photo box
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    // Center canvas origin
    ctx.translate(width / 2 + pan.x, height / 2 + pan.y);

    // Apply rotation
    ctx.rotate((rotation * Math.PI) / 180);

    // Apply scaling
    ctx.scale(zoom, zoom);

    // Apply filters
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;

    // Draw centered image
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    ctx.restore();
  }, [zoom, rotation, pan, brightness, contrast]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  // Mouse Drag / Touch Drag handling
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    dragStart.current = {
      x: e.touches[0].clientX - pan.x,
      y: e.touches[0].clientY - pan.y,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    setPan({
      x: e.touches[0].clientX - dragStart.current.x,
      y: e.touches[0].clientY - dragStart.current.y,
    });
  };

  // Rotation triggers
  const handleRotateLeft = () => setRotation((prev) => (prev - 90 + 360) % 360);
  const handleRotateRight = () => setRotation((prev) => (prev + 90) % 360);

  // Auto Enhance
  const handleAutoEnhance = async () => {
    if (!currentSrc) return;
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceImage(currentSrc);
      setCurrentSrc(enhanced);
    } catch {
      // Ignore
    } finally {
      setIsEnhancing(false);
    }
  };

  // Reset adjustments
  const handleReset = () => {
    setCurrentSrc(imageSrc);
    setZoom(0.3);
    setRotation(0);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
  };

  // Export & Save
  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    onSave(dataUrl);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="image-editor-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit Student Photo
          </h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <div className="modal-body">
          {/* Canvas Viewport & Crop Overlay */}
          <div className="canvas-wrapper">
            <canvas
              ref={canvasRef}
              className="editor-canvas"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
            />
            <div className="crop-guideline-overlay">
              <span className="drag-hint">Drag image to position</span>
            </div>
          </div>

          {/* Controls Grid */}
          <div className="editor-controls">
            {/* Zoom Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Zoom / Scale</span>
                <span>{Math.round(zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
              />
            </div>

            {/* Brightness Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Brightness</span>
                <span>{brightness}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                step="1"
                value={brightness}
                onChange={(e) => setBrightness(parseInt(e.target.value))}
              />
            </div>

            {/* Contrast Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Contrast</span>
                <span>{contrast}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                step="1"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value))}
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="action-buttons-row">
              <button className="editor-btn secondary" onClick={handleRotateLeft} title="Rotate 90° Left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 2v6h6" />
                  <path d="M2.66 15.57a10 10 0 1 0 .57-8.38L2.5 8" />
                </svg>
                Rotate Left
              </button>

              <button className="editor-btn secondary" onClick={handleRotateRight} title="Rotate 90° Right">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21.5 2v6h-6" />
                  <path d="M21.34 15.57a10 10 0 1 1-.57-8.38L21.5 8" />
                </svg>
                Rotate Right
              </button>

              <button
                className="editor-btn auto-enhance-btn"
                onClick={handleAutoEnhance}
                disabled={isEnhancing}
                title="Apply auto-enhancement filters"
              >
                {isEnhancing ? (
                  <>
                    <span className="spinner-sm" /> Enhancing...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Auto Enhance
                  </>
                )}
              </button>

              <button className="editor-btn secondary" onClick={handleReset} title="Reset all adjustments">
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="modal-save-btn" onClick={handleSave}>
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}
