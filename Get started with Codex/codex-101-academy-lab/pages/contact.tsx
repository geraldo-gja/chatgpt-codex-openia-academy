export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-gray-800 dark:text-gray-200">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight text-gray-950 dark:text-white">Contact Us</h1>
      <div className="space-y-5 leading-relaxed">
        <p>This page is part of a course exercise about navigating the AGENTS.md microsite.</p>
        <p>For the exercise, the fictional project team can be reached at <code className="rounded bg-purple-100 px-1 dark:bg-purple-900">hello@agents-md.example</code>. This address is illustrative and does not receive messages.</p>
        <p>For questions about OpenAI products, use the contact or support options on the official OpenAI website.</p>
        <p>This microsite is a practical exercise from the OpenAI Academy course <a href="https://academy.openai.com/home/courses/get-started-with-codex-zy8qn" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">Get Started with Codex</a>, where learners practice collaborating with Codex on a project.</p>
      </div>
    </main>
  );
}
