import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import PhotoUpload from "@/components/photo-upload";
import PhotoGallery from "@/components/photo-gallery";
import PhotoModal from "@/components/photo-modal";
import { type Photo } from "@shared/schema";
import { Upload, Images, Heart, MapPin, Camera } from "lucide-react";

export default function Home() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const { data: photos = [], isLoading, refetch } = useQuery<Photo[]>({
    queryKey: ["/api/photos"],
  });

  const handlePhotoClick = (photo: Photo, index: number) => {
    setSelectedPhoto(photo);
    setSelectedPhotoIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  };

  const handlePrevPhoto = () => {
    if (photos.length > 0) {
      const newIndex = selectedPhotoIndex > 0 ? selectedPhotoIndex - 1 : photos.length - 1;
      setSelectedPhotoIndex(newIndex);
      setSelectedPhoto(photos[newIndex]);
    }
  };

  const handleNextPhoto = () => {
    if (photos.length > 0) {
      const newIndex = selectedPhotoIndex < photos.length - 1 ? selectedPhotoIndex + 1 : 0;
      setSelectedPhotoIndex(newIndex);
      setSelectedPhoto(photos[newIndex]);
    }
  };

  const handleUploadSuccess = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-sm bg-card/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-serif text-xl font-semibold text-foreground" data-testid="nav-title">
              Gerardo & Maritza
            </div>
            <div className="flex items-center space-x-6">
              <button 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="nav-upload"
              >
                <Upload className="w-4 h-4 mr-2" />
                Subir
              </button>
              <button 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
                onClick={() => document.getElementById('gallery-section')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="nav-gallery"
              >
                <Images className="w-4 h-4 mr-2" />
                Galería
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6" data-testid="hero-title">
            Recuerdos de Nuestra Boda
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="hero-description">
            Comparte tus hermosos momentos de nuestro día especial. Sube tus fotos y ayúdanos a crear una 
            colección de recuerdos que atesoraremos para siempre.
          </p>
          <div className="text-sm text-muted-foreground flex items-center justify-center space-x-4" data-testid="wedding-details">
            <span className="flex items-center">
              <Heart className="w-4 h-4 text-accent mr-2" />
              6 de Septiembre, 2025
            </span>
            <span>•</span>
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              Los Lunas, NM
            </span>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload-section" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-4" data-testid="upload-title">
              Comparte Tus Fotos
            </h2>
            <p className="text-muted-foreground" data-testid="upload-description">
              Arrastra y suelta tus fotos de boda aquí, o haz clic para explorar
            </p>
          </div>
          
          <PhotoUpload onUploadSuccess={handleUploadSuccess} />
        </div>
      </section>

      {/* Photo Gallery */}
      <section id="gallery-section" className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-4" data-testid="gallery-title">
              Galería de Boda
            </h2>
            <p className="text-muted-foreground mb-6" data-testid="gallery-description">
              Hermosos momentos capturados por nuestros amigos y familia
            </p>
            <div className="flex justify-center items-center space-x-4 text-sm text-muted-foreground" data-testid="gallery-stats">
              <span className="flex items-center">
                <Images className="w-4 h-4 mr-1" />
                {photos.length} fotos
              </span>
              <span>•</span>
              <span className="flex items-center">
                <Camera className="w-4 h-4 mr-1" />
                {new Set(photos.map(p => p.uploadedBy)).size} colaboradores
              </span>
            </div>
          </div>
          
          <PhotoGallery 
            photos={photos} 
            isLoading={isLoading}
            onPhotoClick={handlePhotoClick}
          />
        </div>
      </section>

      {/* Photo Modal */}
      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          photoIndex={selectedPhotoIndex}
          totalPhotos={photos.length}
          onClose={handleCloseModal}
          onPrev={handlePrevPhoto}
          onNext={handleNextPhoto}
          onDelete={() => {
            refetch();
            handleCloseModal();
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="font-serif text-2xl font-semibold text-foreground mb-4" data-testid="footer-title">
            Gerardo & Maritza
          </div>
          <p className="text-muted-foreground mb-6" data-testid="footer-message">
            Gracias por compartir nuestro día especial y ayudarnos a crear estos hermosos recuerdos.
          </p>
          <div className="flex justify-center items-center space-x-6 text-sm text-muted-foreground" data-testid="footer-details">
            <span className="flex items-center">
              <Heart className="w-4 h-4 text-accent mr-1" />
              6 de Septiembre, 2025
            </span>
            <span>•</span>
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              Los Lunas, NM
            </span>
            <span>•</span>
            <span className="flex items-center">
              <Camera className="w-4 h-4 mr-1" />
              {photos.length} recuerdos compartidos
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
