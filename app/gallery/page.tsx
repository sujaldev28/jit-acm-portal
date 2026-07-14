import { MasonryGallery } from "@/components/MasonryGallery";

export const metadata = {
  title: "Photo & Video Gallery | JIT ACM Student Chapter",
  description: "Explore high-resolution visual highlights from JIT ACM hackathons, keynotes, and bootcamps.",
};

export default function GalleryPage() {
  return (
    <div className="pt-20">
      <MasonryGallery />
    </div>
  );
}
