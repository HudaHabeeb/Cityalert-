import { useState } from "react";
import { Upload, MapPin, Camera, X, ChevronRight, ChevronLeft, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { id: 1, title: "Upload Media", description: "Add photos or videos" },
  { id: 2, title: "Location", description: "Where did this happen?" },
  { id: 3, title: "Details", description: "Describe what you witnessed" },
  { id: 4, title: "Submit", description: "Review and send" },
];

export const ReportForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [location, setLocation] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast({
      title: "Report Submitted",
      description: "Thank you! Your field report is being reviewed by our team.",
    });
    setCurrentStep(1);
    setFiles([]);
    setLocation("");
    setTitle("");
    setDescription("");
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return files.length > 0;
      case 2: return location.trim().length > 0;
      case 3: return title.trim().length > 0 && description.trim().length > 0;
      default: return true;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Steps - Blue to Green liquid fill */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex items-center justify-center w-11 h-11 rounded-xl border-2 transition-all duration-500",
                  currentStep > step.id
                    ? "bg-gradient-to-br from-accent to-success border-accent text-white glow-green"
                    : currentStep === step.id
                    ? "bg-gradient-to-br from-primary to-accent border-primary text-primary-foreground glow-blue-green animate-pulse-glow"
                    : "glass-card border-white/20 text-muted-foreground"
                )}
              >
                {currentStep > step.id ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-bold">{step.id}</span>
                )}
              </div>
              <div className="mt-2 text-center hidden sm:block">
                <p className="text-xs font-semibold text-foreground">{step.title}</p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-12 sm:w-20 h-1 mx-2 rounded-full transition-all duration-500",
                  currentStep > step.id 
                    ? "bg-gradient-to-r from-accent to-success" 
                    : "bg-white/10"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="glass-card rounded-2xl p-6">
        {/* Step 1: Upload Media */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fade-slide">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Upload Photos or Videos</h3>
              <p className="text-sm text-muted-foreground">Share visual evidence of what you witnessed.</p>
            </div>

            <div className={cn(
              "border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300",
              "border-white/20 hover:border-primary/50 hover:glow-primary cursor-pointer glass-light"
            )}>
              <input type="file" accept="image/*,video/*" multiple onChange={handleFileChange} className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PNG, JPG, MP4 up to 50MB</p>
                  </div>
                </div>
              </label>
            </div>

            {files.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {files.map((file, index) => (
                  <div key={index} className="relative aspect-video rounded-xl overflow-hidden glass-light group">
                    {file.type.startsWith("image/") ? (
                      <img src={URL.createObjectURL(file)} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full"><Camera className="h-8 w-8 text-muted-foreground" /></div>
                    )}
                    <button onClick={() => removeFile(index)} className="absolute top-2 right-2 p-1.5 rounded-lg bg-alert-red text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 2: Location */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fade-slide">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Where did this happen?</h3>
              <p className="text-sm text-muted-foreground">Help us pinpoint the exact location.</p>
            </div>
            <div className="space-y-3">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Enter address or neighborhood..." value={location} onChange={(e) => setLocation(e.target.value)} className="pl-12 glass-input border-white/10 focus:border-primary/50 rounded-xl h-12" />
              </div>
              <Button variant="outline" className="w-full gap-2 glass-card border-white/10 hover:border-accent/40 hover:glow-accent rounded-xl h-11 text-accent">
                <MapPin className="h-4 w-4" />Use My Current Location
              </Button>
            </div>
            <div className="aspect-video rounded-2xl glass-light flex items-center justify-center border border-white/10">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Map integration would appear here</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Details */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-fade-slide">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Describe what you witnessed</h3>
              <p className="text-sm text-muted-foreground">Provide as much detail as possible.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-foreground">Report Title</Label>
                <Input id="title" placeholder="Brief summary..." value={title} onChange={(e) => setTitle(e.target.value)} className="glass-input border-white/10 focus:border-primary/50 rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-foreground">Full Description</Label>
                <Textarea id="description" placeholder="What happened? When? Who was involved?" value={description} onChange={(e) => setDescription(e.target.value)} rows={6} className="glass-input border-white/10 focus:border-primary/50 rounded-xl resize-none" />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div className="space-y-5 animate-fade-slide">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Review Your Report</h3>
              <p className="text-sm text-muted-foreground">Please review before sending.</p>
            </div>
            <div className="p-5 glass-light rounded-xl border border-accent/20">
              <h4 className="font-display font-semibold text-foreground mb-2">{title}</h4>
              <p className="text-sm text-muted-foreground mb-3">{description}</p>
              <div className="flex items-center gap-2 text-xs text-accent">
                <MapPin className="h-3.5 w-3.5" />{location}
              </div>
            </div>
            {files.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {files.map((file, index) => (
                  <div key={index} className="aspect-square rounded-xl overflow-hidden glass-light">
                    {file.type.startsWith("image/") && <img src={URL.createObjectURL(file)} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Navigation - Green for actions */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
          <Button variant="outline" onClick={() => setCurrentStep((prev) => prev - 1)} disabled={currentStep === 1} className="gap-2 glass-card border-white/10 hover:border-primary/40 rounded-xl">
            <ChevronLeft className="h-4 w-4" />Back
          </Button>
          {currentStep < 4 ? (
            <Button onClick={() => setCurrentStep((prev) => prev + 1)} disabled={!canProceed()} className="gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl btn-shimmer">
              Continue<ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isSubmitting} className="gap-2 bg-gradient-to-r from-accent to-success text-white rounded-xl btn-shimmer glow-green">
              {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" />Submitting...</>) : (<>Submit Report<Check className="h-4 w-4" /></>)}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
