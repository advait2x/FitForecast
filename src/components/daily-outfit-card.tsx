import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Heart, RotateCcw, ShoppingBag, X, MapPin, CloudSun, Thermometer, Sparkles } from "lucide-react";

type OutfitItem = {
  type: string;
  name: string;
  imageUrl: string;
  price?: string;
  shopUrl?: string;
};

type WeatherSummary = {
  temp: number;
  condition: string;
  location: string;
};

interface DailyOutfitCardProps {
  title?: string;
  weather?: WeatherSummary;
  items?: OutfitItem[];
  suggestions?: OutfitItem[];
  premium?: boolean;
}

export default function DailyOutfitCard({
  title = "Smart Casual Comfort",
  weather = { temp: 72, condition: "Partly Cloudy", location: "San Francisco, CA" },
  items = [
    { type: "Top", name: "White Oxford Shirt", imageUrl: "https://images.unsplash.com/photo-1520975922215-c0f2a5a9a2ce?w=600&q=60" },
    { type: "Outerwear", name: "Light Denim Jacket", imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6cf7?w=600&q=60" },
    { type: "Bottom", name: "Slim Chinos", imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=60" },
    { type: "Shoes", name: "White Sneakers", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=60" },
  ],
  suggestions = [
    { type: "Accessory", name: "Minimal Watch", imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=60", price: "$89", shopUrl: "https://example.com/watch" },
    { type: "Hat", name: "Cap", imageUrl: "https://images.unsplash.com/photo-1520975922215-c0f2a5a9a2ce?w=600&q=60", price: "$29", shopUrl: "https://example.com/cap" },
  ],
  premium = false,
}: DailyOutfitCardProps) {
  return (
    <div className="bg-white">
      <Card className="overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-xl">{title}</CardTitle>
              <CardDescription className="mt-1 flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-sm">
                  <Thermometer className="h-4 w-4" />
                  {weather.temp}°F
                </span>
                <span className="inline-flex items-center gap-1 text-sm">
                  <CloudSun className="h-4 w-4" />
                  {weather.condition}
                </span>
                <span className="inline-flex items-center gap-1 text-sm">
                  <MapPin className="h-4 w-4" />
                  {weather.location}
                </span>
              </CardDescription>
            </div>
            <Button variant="secondary" size="sm" className="gap-1">
              <Sparkles className="h-4 w-4" />
              AI Pick
            </Button>
          </div>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-6">
          {/* Clothing Grid */}
          <div className="grid grid-cols-2 gap-3">
            {items.slice(0, 4).map((item, i) => (
              <div key={i} className="relative rounded-lg overflow-hidden border bg-white">
                <img src={item.imageUrl} alt={item.name} className="h-32 w-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs px-2 py-1">
                  {item.type}: {item.name}
                </div>
              </div>
            ))}
          </div>

          {/* Complete the Look */}
          <div className="flex flex-col">
            <h4 className="font-semibold mb-3">Complete the Look</h4>
            <ul className="space-y-3">
              {suggestions.map((s, idx) => (
                <li key={idx} className="flex items-center justify-between gap-3 p-2 rounded-lg border bg-white">
                  <div className="flex items-center gap-3">
                    <img src={s.imageUrl} alt={s.name} className="h-10 w-10 rounded object-cover" />
                    <div>
                      <div className="text-sm font-medium">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.type} {s.price ? `• ${s.price}` : ""}</div>
                    </div>
                  </div>
                  {s.shopUrl ? (
                    <a href={s.shopUrl} target="_blank" rel="noreferrer">
                      <Button size="sm" className="gap-2">
                        <ShoppingBag className="h-4 w-4" /> Shop
                      </Button>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter className="justify-between">
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" className="gap-1">
              <Heart className="h-4 w-4" /> Like
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <X className="h-4 w-4" /> Dislike
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-1">
              <RotateCcw className="h-4 w-4" /> Re-roll
            </Button>
            {!premium && (
              <a href="#upgrade" className="text-xs text-primary underline">
                Upgrade to Premium for unlimited re-rolls
              </a>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
