import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type Photo } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Camera, Heart, Download, Trash2, ChevronLeft, ChevronRight, X } from "lucide-react";

interface PhotoModalProps {
  photo: Photo;
  photoIndex: number;
  totalPhotos: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDelete: () => void;
}

export default function PhotoModal({
  photo,
  photoIndex,
  totalPhotos,
  onClose,
  onPrev,
  onNext,
  onDelete,
}: PhotoModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (photoId: string) => {
      await apiRequest("DELETE", `/api/photos/${photoId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
      onDelete();
      toast({
        title: "Foto eliminada",
        description: "La foto ha sido eliminada exitosamente.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error al eliminar",
        description: error.message || "Error al eliminar la foto.",
        variant: "destructive",
      });
    },
  });

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = photo.url;
    link.download = photo.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return "Yesterday";
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-4xl max-h-[90vh] p-0 overflow-hidden [&>button]:hidden"
        data-testid="photo-modal"
      >
        {/* Modal Header */}
        <DialogHeader className="flex flex-row items-center justify-between p-4 border-b border-border">
          <DialogTitle className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <div className="font-medium text-foreground" data-testid="modal-uploader">
                {photo.uploadedBy}
              </div>
              <div className="text-sm text-muted-foreground" data-testid="modal-upload-time">
                {formatTimeAgo(new Date(photo.uploadedAt))}
              </div>
            </div>
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="rounded-full"
            data-testid="button-close-modal"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        {/* Modal Image */}
        <div className="relative">
          <img
            src={photo.url}
            alt={photo.originalName}
            className="w-full max-h-[60vh] object-contain"
            data-testid="modal-photo-image"
          />
          
          {/* Navigation Arrows */}
          {totalPhotos > 1 && (
            <>
              <Button
                variant="secondary"
                size="sm"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full p-3"
                onClick={onPrev}
                data-testid="button-prev-photo"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full p-3"
                onClick={onNext}
                data-testid="button-next-photo"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-accent transition-colors"
                onClick={() => {
                  // TODO: Implement like functionality
                  toast({
                    title: "Función próximamente",
                    description: "¡Los likes de fotos estarán disponibles pronto!",
                  });
                }}
                data-testid="button-like-photo"
              >
                <Heart className="w-4 h-4 mr-2" />
                <span>Me Gusta</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                data-testid="button-download-photo"
              >
                <Download className="w-4 h-4 mr-2" />
                <span>Descargar</span>
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground" data-testid="modal-photo-counter">
                Foto {photoIndex + 1} de {totalPhotos}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                onClick={() => {
                  if (window.confirm("¿Estás seguro de que quieres eliminar esta foto?")) {
                    deleteMutation.mutate(photo.id);
                  }
                }}
                disabled={deleteMutation.isPending}
                data-testid="button-delete-photo"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
