// src/pages/ComingSoonPage.tsx
export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <main className="min-h-[60vh] bg-white px-6 py-20 text-center text-gray-900 dark:bg-[#101114] dark:text-white">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-gray-500">This page is coming soon.</p>
    </main>
  )
}