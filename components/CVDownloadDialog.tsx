'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Download, FileText, X } from 'lucide-react';
import { toast } from 'sonner';

interface CVDownloadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CVDownloadDialog({ open, onOpenChange }: CVDownloadDialogProps) {
  const handleDownload = async () => {
    try {
      // TODO: Integrate with your Node.js backend for tracking
      // Example: await fetch('/api/track-download', { method: 'POST', body: JSON.stringify({ user_agent: navigator.userAgent }) })

      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Akshay_Mulgavkar_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('CV download started!');
      onOpenChange(false);
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Download failed. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Download Curriculum Vitae</DialogTitle>
          <DialogDescription>
            View my complete professional background, education, and research interests.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-muted/50 rounded-lg p-6 border-2 border-border">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <FileText className="h-8 w-8" />
              </div>
              <div className="flex-grow">
                <h3 className="font-semibold text-lg mb-2">Akshay Mulgavkar - CV</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Comprehensive CV including detailed information about research interests,
                  technical expertise, professional experience, publications, and academic background.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 rounded bg-background border">PDF Format</span>
                  <span className="px-2 py-1 rounded bg-background border">Updated 2026</span>
                  <span className="px-2 py-1 rounded bg-background border">ATS-Friendly</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleDownload} className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Download CV
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)} className="gap-2">
              <X className="h-4 w-4" />
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
