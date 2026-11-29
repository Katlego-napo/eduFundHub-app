import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/service";
import { getCurrentUserWithRole } from "@/lib/auth/getCurrentUserWithRole";

// Publishes or unpublishes several quizzes at once (e.g. a whole topic).
// Body: { ids: string[], published: boolean }  Admins only.
export async function POST(request: Request) {
  const { user, isAdmin } = await getCurrentUserWithRole();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  if (!isAdmin) return NextResponse.json({ error: "Admins only." }, { status: 403 });

  const body = await request.json().catch(() => null);
  const ids: unknown = body?.ids;
  if (
    !Array.isArray(ids) ||
    ids.length === 0 ||
    ids.length > 500 ||
    !ids.every((id) => typeof id === "string" && id.length > 0 && id.length <= 64) ||
    typeof body?.published !== "boolean"
  ) {
    return NextResponse.json(
      { error: "Send 1 to 500 quiz ids and published: true or false." },
      { status: 400 }
    );
  }

  const { data, error } = await createServiceClient()
    .from("quizzes")
    .update({ published: body.published })
    .in("id", ids as string[])
    .select("id");

  if (error) {
    console.error("Bulk quiz publish failed:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidatePath("/quizzes");
  return NextResponse.json({ success: true, updated: data?.length ?? 0 });
}
