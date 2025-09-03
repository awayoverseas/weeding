import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CloudUpload, CheckCircle, AlertCircle, X } from "lucide-react";
import { type UploadProgress } from "@/lib/types";

interface PhotoUploadProps {
  onUploadSuccess: () => void;
}

export default function PhotoUpload({ onUploadSuccess }: PhotoUploadProps) {
  const [uploaderName, setUploaderName] = useState("");
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await apiRequest("POST", "/api/photos", formData);
      return response.json();
    },
    onSuccess: () => {
      setUploadProgress([]);
      setIsUploading(false);
      onUploadSuccess();
      toast({
        title: "Subida exitosa",
        description: "¡Tus fotos han sido subidas exitosamente!",
      });
    },
    onError: (error) => {
      setIsUploading(false);
      toast({
        title: "Error en la subida",
        description: error.message || "Error al subir las fotos. Por favor intenta de nuevo.",
        variant: "destructive",
      });
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const formData = new FormData();
    const progressItems: UploadProgress[] = [];

    acceptedFiles.forEach((file, index) => {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Tipo de archivo inválido",
          description: `${file.name} no es un archivo de imagen válido.`,
          variant: "destructive",
        });
        return;
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "Archivo muy grande",
          description: `${file.name} es más grande de 10MB.`,
          variant: "destructive",
        });
        return;
      }

      formData.append('photos', file);
      progressItems.push({
        fileId: `${index}-${file.name}`,
        filename: file.name,
        progress: 0,
        status: 'uploading',
      });
    });

    if (progressItems.length === 0) return;

    formData.append('uploadedBy', uploaderName || 'Anonymous Guest');
    
    setUploadProgress(progressItems);
    setIsUploading(true);

    // Simulate progress updates
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => 
        prev.map(item => ({
          ...item,
          progress: Math.min(item.progress + Math.random() * 30, 90),
        }))
      );
    }, 500);

    uploadMutation.mutate(formData, {
      onSettled: () => {
        clearInterval(progressInterval);
        setUploadProgress(prev => 
          prev.map(item => ({
            ...item,
            progress: 100,
            status: 'completed' as const,
          }))
        );
      },
    });
  }, [uploaderName, uploadMutation, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp', '.heic'],
    },
    multiple: true,
    maxFiles: 20,
  });

  const removeUploadItem = (fileId: string) => {
    setUploadProgress(prev => prev.filter(item => item.fileId !== fileId));
  };

  return (
    <div className="space-y-6">
      {/* Uploader Name Input */}
      <div className="max-w-md mx-auto">
        <Input
          placeholder="Tu nombre (opcional)"
          value={uploaderName}
          onChange={(e) => setUploaderName(e.target.value)}
          className="text-center"
          data-testid="input-uploader-name"
        />
      </div>

      {/* Upload Dropzone */}
      <div
        {...getRootProps()}
        className={`upload-dropzone bg-card border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-all duration-300 ${
          isDragActive ? 'dragover' : ''
        }`}
        data-testid="dropzone-upload"
      >
        <input {...getInputProps()} data-testid="input-file-upload" />
        <div className="flex flex-col items-center">
          <CloudUpload className="w-16 h-16 text-muted-foreground mb-6" />
          <h3 className="text-xl font-medium text-foreground mb-2" data-testid="dropzone-title">
            {isDragActive ? "Suelta tus fotos aquí" : "Suelta tus fotos aquí"}
          </h3>
          <p className="text-muted-foreground mb-6" data-testid="dropzone-description">
            o <span className="text-primary font-medium">explora archivos</span>
          </p>
          <div className="text-sm text-muted-foreground" data-testid="dropzone-requirements">
            Formatos: JPG, PNG, HEIC • Máx 10MB por archivo • Hasta 20 archivos
          </div>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadProgress.length > 0 && (
        <Card data-testid="upload-progress-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-foreground" data-testid="upload-status">
                {isUploading ? "Subiendo fotos..." : "¡Subida completa!"}
              </span>
              <span className="text-sm text-muted-foreground" data-testid="upload-count">
                {uploadProgress.filter(item => item.status === 'completed').length} de {uploadProgress.length} completadas
              </span>
            </div>
            
            <div className="space-y-3">
              {uploadProgress.map((item) => (
                <div key={item.fileId} className="space-y-2" data-testid={`upload-item-${item.fileId}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground truncate flex-1 mr-4">
                      {item.filename}
                    </span>
                    <div className="flex items-center space-x-2">
                      {item.status === 'completed' && (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      )}
                      {item.status === 'error' && (
                        <AlertCircle className="w-4 h-4 text-destructive" />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeUploadItem(item.fileId)}
                        data-testid={`button-remove-${item.fileId}`}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <Progress value={item.progress} className="h-2" />
                </div>
              ))}
            </div>
            
            {isUploading && (
              <div className="flex items-center mt-4 text-sm text-muted-foreground" data-testid="upload-processing">
                <CheckCircle className="w-4 h-4 text-primary mr-2" />
                Procesando y optimizando imágenes...
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
