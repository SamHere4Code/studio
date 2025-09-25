"use client";

import type { Post } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, MessageCircle, Repeat, School, Hospital, Building, Landmark } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import React from "react";

type PostCardProps = {
  post: Post;
};

const categoryIcons: Record<Post["category"], React.ElementType> = {
  Infrastructure: Building,
  Healthcare: Hospital,
  Education: School,
  Environment: () => <span className="text-accent">&#9883;</span>,
  Governance: Landmark,
  Other: () => <></>,
};

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = React.useState(false);
  const [likeCount, setLikeCount] = React.useState(post.likes);
  const [isAnimating, setIsAnimating] = React.useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    if (!isLiked) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  const CategoryIcon = categoryIcons[post.category];

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-start gap-4 p-4">
        <Avatar>
          <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
          <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-bold">{post.author.name}</span>
            <span className="text-sm text-muted-foreground">{post.author.handle}</span>
            <span className="text-sm text-muted-foreground">&middot;</span>
            <span className="text-sm text-muted-foreground">
              {formatDistanceToNow(post.timestamp, { addSuffix: true })}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">{post.state}</div>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <CategoryIcon className="h-3 w-3" />
          {post.category}
        </Badge>
      </CardHeader>
      <CardContent className="px-4 pb-2 text-sm text-foreground/90">
        <p>{post.content}</p>
      </CardContent>
      <CardFooter className="flex justify-start gap-8 p-4">
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-primary" onClick={handleLike}>
          <Heart className={cn("h-4 w-4", isLiked && "fill-current text-red-500", isAnimating && "animate-like")} />
          <span>{likeCount.toLocaleString()}</span>
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-blue-500">
          <MessageCircle className="h-4 w-4" />
          <span>{post.comments.toLocaleString()}</span>
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-accent">
          <Repeat className="h-4 w-4" />
          <span>{post.reposts.toLocaleString()}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
