import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, Camera, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (base64: string, mimeType: string) => void;
  isAnalyzing: boolean;
}

export default function UploadDialog({ isOpen, onClose, onUpload, isAnalyzing }: UploadDialogProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        setMimeType(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (preview) {
      const base64Data = preview.split(",")[1];
      onUpload(base64Data, mimeType);
    }
  };

  const clear = () => {
    setPreview(null);
    setMimeType("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-[#0a0a0a] border-white/10 text-white p-0 overflow-hidden rounded-none">
        <div className="p-8 space-y-6">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black uppercase italic tracking-tighter">
              Upload Physique
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              For best results, use a clear, full-body photo with neutral lighting.
            </DialogDescription>
          </DialogHeader>

          <div className="relative aspect-[4/5] bg-white/[0.03] border-2 border-dashed border-white/10 flex items-center justify-center group overflow-hidden">
            <AnimatePresence mode="wait">
              {preview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full"
                >
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-4 right-4 rounded-none h-8 w-8"
                    onClick={clear}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 text-center p-6"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#F27D26]/20 transition-colors">
                    <Upload className="w-8 h-8 text-white/40 group-hover:text-[#F27D26] transition-colors" />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-tight">Drag & Drop or Click</p>
                    <p className="text-sm text-gray-500">Supports JPG, PNG (Max 5MB)</p>
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 rounded-none border-white/10 text-white hover:bg-white/5 h-12 font-bold uppercase tracking-tight"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              disabled={!preview || isAnalyzing}
              className="flex-1 rounded-none bg-[#F27D26] hover:bg-[#d96a1b] text-white h-12 font-bold uppercase tracking-tight"
              onClick={handleConfirm}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Mass"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
