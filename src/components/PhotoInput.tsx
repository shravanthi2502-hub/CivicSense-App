import { useRef, useState, useEffect } from "react";
import { useI18n } from "@/i18n/I18nContext";
import { Camera, ImagePlus, X } from "lucide-react";

interface PhotoInputProps {
  photo: string | null;
  onChange: (photo: string | null) => void;
}

export function PhotoInput({ photo, onChange }: PhotoInputProps) {
  const { t } = useI18n();
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(photo);

  useEffect(() => {
    setPreview(photo);
  }, [photo]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setPreview(result);
      onChange(result);
    };
    reader.readAsDataURL(file);
  };

  if (preview) {
    return (
      <div className="space-y-3">
        <div className="relative w-full">
          <img
            src={preview}
            alt="Captured"
            className="w-full max-h-80 object-cover border border-[#1F2A44]/20"
          />
          <button
            onClick={() => {
              setPreview(null);
              onChange(null);
              if (cameraRef.current) cameraRef.current.value = "";
              if (galleryRef.current) galleryRef.current.value = "";
            }}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-[#1F2A44] text-white hover:bg-[#B23A2E] transition-colors duration-200"
            aria-label={t.photoRetake}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={() => cameraRef.current?.click()}
          className="btn-ghost text-sm"
        >
          <Camera className="w-4 h-4" />
          {t.photoRetake}
        </button>
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => cameraRef.current?.click()}
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 border border-dashed border-[#1F2A44]/25 hover:border-[#C98A2B] hover:bg-[#C98A2B]/5 transition-all duration-200"
        >
          <Camera className="w-7 h-7 text-[#1F2A44]/50" />
          <span className="text-sm font-medium text-[#1F2A44]">{t.photoCamera}</span>
        </button>
        <button
          onClick={() => galleryRef.current?.click()}
          className="flex-1 flex flex-col items-center justify-center gap-2 py-8 border border-dashed border-[#1F2A44]/25 hover:border-[#C98A2B] hover:bg-[#C98A2B]/5 transition-all duration-200"
        >
          <ImagePlus className="w-7 h-7 text-[#1F2A44]/50" />
          <span className="text-sm font-medium text-[#1F2A44]">{t.photoGallery}</span>
        </button>
      </div>
      <p className="text-xs text-[#1F2A44]/50">{t.photoHint}</p>
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
