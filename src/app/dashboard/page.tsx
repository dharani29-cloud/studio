import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { ArrowRight, Bot, Image as ImageIcon, FileText, ShieldCheck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    title: "Profile Generator",
    description: "Create realistic social media profiles with AI based on simple inputs like name, bio, and interests.",
    icon: Bot,
    href: "/dashboard/profile-generator",
  },
  {
    title: "Avatar Generator",
    description: "Generate diverse and convincing profile pictures from text prompts to match your generated accounts.",
    icon: ImageIcon,
    href: "/dashboard/avatar-generator",
  },
  {
    title: "Content Simulator",
    description: "Simulate social media posts, including text and images, to build a credible content history.",
    icon: FileText,
    href: "/dashboard/content-simulator",
  },
  {
    title: "Authenticity Analyzer",
    description: "Analyze generated profiles against detection algorithms and get feedback for improving realism.",
    icon: ShieldCheck,
    href: "/dashboard/authenticity-analyzer",
  },
];

export default function DashboardPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'dashboard-hero');
  
  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome to FaceGuard"
        description="Your toolkit for generating and analyzing social media profiles to strengthen detection models."
      />

      <Card>
        <CardContent className="p-0">
          <div className="relative h-64 w-full">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover rounded-t-lg"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h2 className="text-3xl font-bold text-white">Get Started with AI Tools</h2>
              <p className="text-gray-200 mt-2 max-w-2xl">
                Select a feature below to begin generating profiles, avatars, content, or analyzing account authenticity.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">
                   <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardContent>
               <Button asChild className="w-full">
                 <Link href={feature.href}>
                   Use Tool <ArrowRight className="ml-2 h-4 w-4" />
                 </Link>
               </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
