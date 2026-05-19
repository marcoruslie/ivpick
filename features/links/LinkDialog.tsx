"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { createLink, updateLink } from "@/services/links";
import type { AffiliateLink } from "@/types/database";
import type { LinkValues } from "@/features/links/validation";
import { LinkForm } from "@/features/links/LinkForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LinkDialogProps {
  mode: "create" | "edit";
  /** Button / element that opens the dialog when clicked. */
  trigger: ReactNode;
  link?: AffiliateLink;
  userId: string;
  onSaved: () => void;
}

export function LinkDialog({ mode, trigger, link, userId, onSaved }: LinkDialogProps) {
  const [open, setOpen] = useState(false);

  async function handleSubmit(values: LinkValues) {
    const supabase = createClient();
    try {
      if (mode === "create") {
        await createLink(supabase, userId, values);
        toast.success("Link added successfully!");
      } else if (link) {
        await updateLink(supabase, link.id, values);
        toast.success("Link updated!");
      }
      setOpen(false);
      onSaved();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  const defaultValues: Partial<LinkValues> | undefined = link
    ? {
        title: link.title,
        affiliate_url: link.affiliate_url,
        description: link.description ?? "",
        image_url: link.image_url ?? "",
        category: link.category as LinkValues["category"] | undefined,
      }
    : undefined;

  return (
    <>
      {/* Wrap the trigger in a div that opens the dialog on click */}
      <div onClick={() => setOpen(true)} style={{ display: "contents" }}>
        {trigger}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg border-white/10 bg-[oklch(0.14_0_0)] text-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-white">
              {mode === "create" ? "Add New Link" : "Edit Link"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-2">
            <LinkForm
              defaultValues={defaultValues}
              onSubmit={handleSubmit}
              submitLabel={mode === "create" ? "Add Link" : "Save Changes"}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
