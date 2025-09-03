import { useState } from "react";
import { type Photo } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Grid, Grid3X3, Heart, Camera } from "lucide-react";
import MasonryGrid from "@/components/masonry-grid";

interface PhotoGalleryProps {
  photos: Photo[];
  isLoading: boolean;
  onPhotoClick: (photo: Photo, index: number) => void;
}

export default function PhotoGallery({ photos, isLoading, onPhotoClick }: PhotoGalleryProps) {
  const [sortBy, setSortBy] = useState("latest");
  const [filterBy, setFilterBy] = useState("all");
  const [viewMode, setViewMode] = useState<"masonry" | "grid">("masonry");

  const filteredAndSortedPhotos = photos
    .filter(photo => {
      if (filterBy === "all") return true;
      // Add filtering logic based on categories if needed
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
        case "latest":
        default:
          return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
      }
    });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-32" />
          </div>
          <div className="flex items-center space-x-2">
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-10 w-10" />
          </div>
        </div>
        <div className="masonry-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="masonry-item">
              <Skeleton className="w-full h-64 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-16" data-testid="gallery-empty-state">
        <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-medium text-foreground mb-2">No hay fotos aún</h3>
        <p className="text-muted-foreground">
          ¡Sé el primero en compartir un hermoso recuerdo de la boda!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Gallery Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <Select value={filterBy} onValueChange={setFilterBy}>
            <SelectTrigger className="w-32" data-testid="select-filter">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las Fotos</SelectItem>
              <SelectItem value="ceremony">Ceremonia</SelectItem>
              <SelectItem value="reception">Recepción</SelectItem>
              <SelectItem value="portraits">Retratos</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32" data-testid="select-sort">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Más Recientes</SelectItem>
              <SelectItem value="oldest">Más Antiguas</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
            data-testid="button-grid-view"
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "masonry" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("masonry")}
            data-testid="button-masonry-view"
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Photo Grid */}
      <MasonryGrid
        photos={filteredAndSortedPhotos}
        onPhotoClick={onPhotoClick}
        viewMode={viewMode}
      />
    </div>
  );
}
