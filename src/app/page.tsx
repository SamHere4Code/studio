import { PostCard } from "@/components/posts/PostCard";
import { CreatePostDialog } from "@/components/posts/CreatePostDialog";
import { posts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Filter, ListFilter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function FeedPage() {
  const sortedPosts = [...posts].sort((a, b) => (b.likes + b.reposts) - (a.likes + a.reposts));

  return (
    <main className="flex-1">
      <div className="container mx-auto max-w-3xl py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold font-headline">Development Feed</h1>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <ListFilter className="mr-2 h-4 w-4" />
                  Sort By
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup value="hot">
                  <DropdownMenuRadioItem value="hot">Hot</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CreatePostDialog />
        </div>

        <div className="space-y-6">
          {sortedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
