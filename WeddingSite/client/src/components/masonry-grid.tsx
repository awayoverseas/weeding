import { type Photo } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Camera } from "lucide-react";

interface MasonryGridProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo, index: number) => void;
  viewMode: "masonry" | "grid";
}

export default function MasonryGrid({ photos, onPhotoClick, viewMode }: MasonryGridProps) {
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return "Yesterday";
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const gridClass = viewMode === "masonry" 
    ? "masonry-grid" 
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4";

  const itemClass = viewMode === "masonry" 
    ? "masonry-item" 
    : "w-full";

  return (
    <div className={gridClass} data-testid="photo-grid">
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className={`${itemClass} group cursor-pointer`}
          onClick={() => onPhotoClick(photo, index)}
          data-testid={`photo-item-${photo.id}`}
        >
          <Card className="relative overflow-hidden bg-card shadow-md hover:shadow-lg transition-all duration-300">
            <div className="relative">
              <img
                src={photo.url}
                alt={photo.originalName}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                data-testid={`photo-img-${photo.id}`}
              />
              
              {/* Photo Overlay */}
              <div className="photo-overlay absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300">
                {/* Like Button */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-white/90 text-foreground hover:bg-white rounded-full shadow-md p-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      // TODO: Implement like functionality
                    }}
                    data-testid={`button-like-${photo.id}`}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Photo Info */}
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center">
                    <Camera className="w-3 h-3 mr-1" />
                    <span data-testid={`photo-uploader-${photo.id}`}>{photo.uploadedBy}</span>
                  </div>
                </div>
                
                {/* Upload Time */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black/70 text-white px-2 py-1 rounded text-xs" data-testid={`photo-time-${photo.id}`}>
                    {formatTimeAgo(new Date(photo.uploadedAt))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
