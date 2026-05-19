"use client";

import { useState, type ReactNode } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { deleteLink } from "@/services/links";
import type { AffiliateLink } from "@/types/database";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

interface DeleteLinkDialogProps {
  link: AffiliateLink;
  trigger: ReactNode;
  onDeleted: () => void;
}

export function DeleteLinkDialog({ link, trigger, onDeleted }: DeleteLinkDialogProps) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      const supabase = createClient();
      await deleteLink(supabase, link.id);
      toast.success("Link deleted.");
      setOpen(false);
      onDeleted();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete. Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      {/* Wrap the trigger to open the dialog */}
      <div onClick={() => setOpen(true)} style={{ display: "contents" }}>
        {trigger}
      </div>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="border-white/10 bg-[oklch(0.14_0_0)] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Link</AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">&ldquo;{link.title}&rdquo;</span>?
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 bg-white/5 text-white hover:bg-white/10">
              Cancel
            </AlertDialogCancel>
            <Button
              onClick={handleDelete}
              disabled={deleting}
              className="bg-red-500/80 text-white hover:bg-red-500 disabled:opacity-60"
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Deleting…
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 size-4" />
                  Delete
                </>
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
