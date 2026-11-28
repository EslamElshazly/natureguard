"use client";
// Event photo gallery. Uploads go straight from the browser to Supabase Storage, to a path the
// API approved; the API then checks the file before it appears here.
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage, type ApiMedia, type ApiMediaList, type ApiUploadTicket } from "@/lib/api";
import { authedFetch } from "@/lib/browser-api";
import { createClient } from "@/lib/supabase/client";

const ACCEPT = ["image/jpeg", "image/png", "image/webp"];

export function EventGallery({ eventId }: { eventId: string }) {
  const [data, setData] = useState<ApiMediaList | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<ApiMedia | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      const { data: list } = await authedFetch<ApiMediaList>(`/events/${eventId}/media`);
      setData(list);
    } catch (err) {
      setMessage(errorMessage(err));
    }
  }, [eventId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const upload = async (files: FileList | null) => {
    if (!files?.length || !data) return;
    setBusy(true);
    setMessage("");
    const supabase = createClient();
    let added = 0;
    try {
      for (const file of Array.from(files)) {
        if (!ACCEPT.includes(file.type)) throw new Error(`${file.name}: only JPEG, PNG and WebP photos are accepted.`);
        if (file.size > data.maxBytes) throw new Error(`${file.name} is larger than 10 MB.`);
        const { data: ticket } = await authedFetch<ApiUploadTicket>(`/events/${eventId}/media/uploads`, {
          method: "POST",
          body: { contentType: file.type, sizeBytes: file.size },
        });
        const { error } = await supabase.storage.from(ticket.bucket).upload(ticket.path, file, { contentType: file.type, upsert: false });
        if (error) throw new Error(`Upload failed for ${file.name}.`);
        await authedFetch(`/media/uploads/${ticket.uploadId}/complete`, { method: "POST" });
        added += 1;
      }
      setMessage(added === 1 ? "Photo added." : `${added} photos added.`);
    } catch (err) {
      setMessage(err instanceof Error && !("code" in err) ? err.message : errorMessage(err));
    } finally {
      if (input.current) input.current.value = "";
      setBusy(false);
      await load();
    }
  };

  const remove = async (media: ApiMedia) => {
    setBusy(true);
    setMessage("");
    try {
      const { data: removed } = await authedFetch<{ bucket: string; path: string }>(`/media/${media.id}`, { method: "DELETE" });
      // The row is gone from the event already; deleting the file is best effort.
      await createClient().storage.from(removed.bucket).remove([removed.path]);
      setOpen(null);
      await load();
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!data) return null;
  if (data.media.length === 0 && !data.canUpload) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-[#1E2939]">Event photos</h2>
        {data.canUpload && (
          <>
            <input
              ref={input}
              type="file"
              accept={ACCEPT.join(",")}
              multiple
              className="hidden"
              onChange={(e) => void upload(e.target.files)}
            />
            <Button size="sm" disabled={busy} onClick={() => input.current?.click()} className="bg-[#3A5B22] hover:bg-[#2F4A1B]">
              {busy ? "Uploading..." : "Add photos"}
            </Button>
          </>
        )}
      </div>

      {data.media.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#D9D9D9] p-6 text-center text-sm text-[#6A7282]">
          No photos yet. JPEG, PNG or WebP, up to 10 MB each.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {data.media.map((media) => (
            <button
              key={media.id}
              type="button"
              onClick={() => setOpen(media)}
              className="relative h-40 cursor-zoom-in overflow-hidden rounded-xl bg-gray-100 md:h-48"
              aria-label={`Open photo by ${media.uploader.fullName}`}
            >
              <Image src={media.url} alt={`Photo by ${media.uploader.fullName}`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
            </button>
          ))}
        </div>
      )}

      {message && <p className="text-sm text-[#6A7282]">{message}</p>}

      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setOpen(null)}>
          <div className="relative max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[70vh] w-full">
              <Image src={open.url} alt={`Photo by ${open.uploader.fullName}`} fill className="object-contain" sizes="100vw" />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-white">
              <span>Shared by {open.uploader.fullName}</span>
              <span className="flex gap-4">
                {open.canRemove && (
                  <button type="button" disabled={busy} className="cursor-pointer text-red-300 hover:underline" onClick={() => void remove(open)}>
                    Remove photo
                  </button>
                )}
                <button type="button" className="cursor-pointer hover:underline" onClick={() => setOpen(null)}>
                  Close
                </button>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
