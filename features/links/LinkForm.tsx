"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { linkSchema, type LinkValues } from "@/features/links/validation";
import { CATEGORIES } from "@/utils/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LinkFormProps {
  defaultValues?: Partial<LinkValues>;
  onSubmit: (values: LinkValues) => Promise<void>;
  submitLabel: string;
}

export function LinkForm({ defaultValues, onSubmit, submitLabel }: LinkFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LinkValues>({
    resolver: zodResolver(linkSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      affiliate_url: defaultValues?.affiliate_url ?? "",
      description: defaultValues?.description ?? "",
      image_url: defaultValues?.image_url ?? "",
      category: defaultValues?.category,
    },
  });

  const categoryValue = watch("category");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lf-title" className="text-sm font-medium text-white/80">
          Title <span className="text-red-400">*</span>
        </Label>
        <Input
          id="lf-title"
          placeholder="e.g. Sony WH-1000XM5 Headphones"
          {...register("title")}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
        />
        {errors.title && (
          <p className="text-xs text-red-400">{errors.title.message}</p>
        )}
      </div>

      {/* Affiliate URL */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lf-url" className="text-sm font-medium text-white/80">
          Affiliate URL <span className="text-red-400">*</span>
        </Label>
        <Input
          id="lf-url"
          placeholder="https://affiliate.example.com/product"
          {...register("affiliate_url")}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
        />
        {errors.affiliate_url && (
          <p className="text-xs text-red-400">{errors.affiliate_url.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="flex flex-col gap-1.5">
        <Label className="text-sm font-medium text-white/80">
          Category <span className="text-red-400">*</span>
        </Label>
        <Select
          value={categoryValue}
          onValueChange={(val) => setValue("category", val as LinkValues["category"], { shouldValidate: true })}
        >
          <SelectTrigger className="w-full border-white/10 bg-white/5 text-white data-placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20">
            <SelectValue placeholder="Choose a category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-xs text-red-400">{errors.category.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lf-desc" className="text-sm font-medium text-white/80">
          Description{" "}
          <span className="text-white/30 font-normal">(optional)</span>
        </Label>
        <Textarea
          id="lf-desc"
          placeholder="Brief description of this product…"
          rows={3}
          {...register("description")}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20 resize-none"
        />
        {errors.description && (
          <p className="text-xs text-red-400">{errors.description.message}</p>
        )}
      </div>

      {/* Image URL */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lf-img" className="text-sm font-medium text-white/80">
          Image URL{" "}
          <span className="text-white/30 font-normal">(optional)</span>
        </Label>
        <Input
          id="lf-img"
          placeholder="https://example.com/product-image.jpg"
          {...register("image_url")}
          className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
        />
        {errors.image_url && (
          <p className="text-xs text-red-400">{errors.image_url.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 w-full bg-emerald-500 text-black font-semibold hover:bg-emerald-400 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Saving…
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}
