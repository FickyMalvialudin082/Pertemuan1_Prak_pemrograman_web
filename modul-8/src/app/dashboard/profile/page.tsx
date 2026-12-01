import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) {
    redirect("/login");
  }

  const userData = JSON.parse(sessionCookie.value);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">
              PROFIL PENGGUNA TERPROTEKSI
            </span>
            <h1 className="text-2xl font-bold text-slate-800">Profil Mahasiswa</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold px-4 py-2 rounded-lg"
            >
              &larr; Dashboard
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                Keluar (Logout)
              </button>
            </form>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 space-y-3 text-sm text-slate-700">
          <h2 className="font-bold text-base text-slate-800 mb-3">Detail Identitas Akun:</h2>
          <p>
            <strong>Nama Lengkap:</strong> {userData.name}
          </p>
          <p>
            <strong>NIM:</strong>{" "}
            {userData.nim || <span className="text-slate-400 italic">Belum diisi</span>}
          </p>
          <p>
            <strong>Email:</strong> {userData.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {userData.role}
          </p>
        </div>
      </div>
    </main>
  );
}
