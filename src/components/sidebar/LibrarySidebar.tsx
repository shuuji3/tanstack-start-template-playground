import { useState } from "react";
import type { CalilLibrary } from "../../types/calil";
import { useLibraryStore } from "../../stores/library";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { DialogTrigger, Dialog, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";

const CATEGORY_LABELS: Record<string, string> = {
  SMALL: "図書室",
  MEDIUM: "図書館(地域)",
  LARGE: "図書館(広域)",
  UNIV: "大学",
  SPECIAL: "専門",
  BM: "移動図書館",
};

const ALL_CATEGORIES = ["SMALL", "MEDIUM", "LARGE", "UNIV", "SPECIAL", "BM"] as const;

function LibraryDetail({ lib }: { lib: CalilLibrary }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{lib.formal}</CardTitle>
        <Badge variant="secondary">{CATEGORY_LABELS[lib.category] ?? lib.category}</Badge>
      </CardHeader>
      <Separator />
      <CardContent>
        <p>{lib.address}</p>
        {lib.tel && <p>Tel: {lib.tel}</p>}
        {lib.url_pc && (
          <a href={lib.url_pc} target="_blank" rel="noopener noreferrer" className="underline">
            Website
          </a>
        )}
      </CardContent>
    </Card>
  );
}

function LibraryListItem({
  lib,
  onSelect,
}: {
  lib: CalilLibrary;
  onSelect: (lib: CalilLibrary) => void;
}) {
  return (
    <DialogTrigger>
      <Button
        variant="ghost"
        className="w-full justify-start rounded-none h-auto px-4 py-3"
        onPress={() => onSelect(lib)}
      >
        <span className="flex-1 min-w-0 text-left">
          <span className="font-medium text-sm block">{lib.formal}</span>
          <span className="text-xs text-muted-foreground block">{lib.address}</span>
        </span>
        <Badge variant="outline">{CATEGORY_LABELS[lib.category] ?? lib.category}</Badge>
      </Button>
      <Dialog>
        <DialogHeader>
          <DialogTitle>{lib.formal}</DialogTitle>
          <DialogDescription>{lib.address}</DialogDescription>
        </DialogHeader>
      </Dialog>
    </DialogTrigger>
  );
}

export function LibrarySidebar() {
  const { libraries, selectedLibrary, setSelectedLibrary } = useLibraryStore();
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filtered =
    categoryFilter === "all"
      ? libraries
      : libraries.filter((lib) => lib.category === categoryFilter);

  return (
    <aside className="w-[400px] h-full border-r bg-background flex flex-col overflow-hidden">
      <div className="p-4 border-b flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Libraries</h2>
          <Badge variant="secondary">{libraries.length}</Badge>
        </div>
        <Select
          selectedKey={categoryFilter}
          onSelectionChange={(key) => setCategoryFilter(key as string)}
        >
          <SelectTrigger>
            <SelectValue>
              {categoryFilter === "all"
                ? "All categories"
                : (CATEGORY_LABELS[categoryFilter] ?? categoryFilter)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem id="all">All categories</SelectItem>
            {ALL_CATEGORIES.map((cat) => (
              <SelectItem key={cat} id={cat}>
                {CATEGORY_LABELS[cat]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedLibrary ? (
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="p-4">
            <Button variant="ghost" size="sm" onPress={() => setSelectedLibrary(null)}>
              ← Back to list
            </Button>
          </div>
          <Separator />
          <ScrollArea className="flex-1 p-4">
            <LibraryDetail lib={selectedLibrary} />
          </ScrollArea>
        </div>
      ) : (
        <ScrollArea className="flex-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-sm text-muted-foreground text-center">
              No libraries loaded.
            </div>
          ) : (
            <div className="divide-y">
              {filtered.map((lib) => (
                <LibraryListItem key={lib.libid} lib={lib} onSelect={setSelectedLibrary} />
              ))}
            </div>
          )}
        </ScrollArea>
      )}
    </aside>
  );
}
