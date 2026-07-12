import { requireUnauth } from "@/features/auth/actions";

export default async function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    await requireUnauth();
    return (
        <main className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6">
            <div className="w-full max-w-sm">{children}</div>
        </main>
    )
}