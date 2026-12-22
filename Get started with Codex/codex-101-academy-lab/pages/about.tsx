export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-gray-800 dark:text-gray-200">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight text-gray-950 dark:text-white">About</h1>
      <div className="space-y-5 leading-relaxed">
        <p>AGENTS.md is a simple, open format for giving coding agents the context they need to work in a project. Think of it as a README for agents.</p>
        <p>The format grew through collaboration across the AI software development ecosystem. It helps teams share project instructions in a predictable place.</p>
        <p>This microsite introduces the format, shows examples, and explains how to start using it in your own repository.</p>
        <p>This site is a practical exercise from the OpenAI Academy course <a href="https://academy.openai.com/home/courses/get-started-with-codex-zy8qn" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">Get Started with Codex</a>. The course uses a real project to practice collaborating with Codex.</p>
      </div>
    </main>
  );
}
