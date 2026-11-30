"use client";

import { useGetAllBookmarksAdminQuery, useHardDeleteBookmarkMutation } from "@/redux/api/bookmarkApi";
import { Bookmark } from "lucide-react";
import { toast } from "sonner";

export default function ModeratorManageBookmarksPage() {
  const [deleteBookmark] = useHardDeleteBookmarkMutation();
  const { data: bookmarksData, isLoading } = useGetAllBookmarksAdminQuery({});
  const bookmarks = bookmarksData?.data || [];

  const handleDelete = async (id: string) => {
    if (confirm("Delete this bookmark?")) {
      try {
        await deleteBookmark(id).unwrap();
        toast.success("Bookmark deleted");
      } catch (error: unknown) {
        const message =
          typeof error === "object" && error !== null && "data" in error &&
          typeof error.data === "object" && error.data !== null &&
          "message" in error.data && typeof error.data.message === "string"
            ? error.data.message
            : "Failed to delete";
        toast.error(message);
      }
    }
  };

  if (isLoading) return <div className="flex items-center justify-center h-64"><div className="animate-spin h-8 w-8 border-2 border-teal-600 rounded-full"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Bookmarks</h1>
        </header>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {bookmarks.length === 0 ? <div className="p-8 text-center text-gray-500">No bookmarks found</div> : (
            <div className="divide-y divide-gray-100">
              {bookmarks.map((b: { id: string; itemType: string; itemId: string }) => (
                <div key={b.id} className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{b.itemType} Bookmark</h3>
                    <p className="text-sm text-gray-500">Item: {b.itemId?.slice(0, 8)}...</p>
                  </div>
                  <button onClick={() => handleDelete(b.id)} className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg">Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
