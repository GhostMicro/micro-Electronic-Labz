import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-9xl font-bold text-zinc-900 select-none">404</h1>
            <div className="absolute">
                <h2 className="text-2xl font-bold text-white mb-4">Signal Lost</h2>
                <p className="text-zinc-500 mb-8">We couldn't find the page you're looking for.</p>
                <Link href="/" className="px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors">
                    Return to Base
                </Link>
            </div>
        </div>
    );
}
