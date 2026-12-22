import Link from "next/link";

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-gray-800 dark:text-gray-200">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight text-gray-950 dark:text-white">Docs</h1>
      <div className="space-y-5 leading-relaxed">
        <p>AGENTS.md is a Markdown file that gives coding agents project instructions. Place it at the root of your repository so agents can find it easily.</p>
        <p>Start with a project overview, development and test commands, and any conventions a new teammate would need. Add more specific AGENTS.md files inside subprojects when their instructions differ.</p>
        <p>Explore the <Link href="/#examples" className="underline hover:no-underline">examples</Link> and <Link href="/#faq" className="underline hover:no-underline">frequently asked questions</Link> on the home page for more guidance.</p>
        <p>The original exercise project is available as a <a href="https://academy.openai.com/api/courses/get-started-with-codex-zy8qn/scorm-proxy/courses/oaiacademy/6a9f04f614bcdee13f2ffe06/get-starte_1790267095770/scormcontent/assets/codex-101-academy-lab.zip" className="underline hover:no-underline">ZIP download from Module 2, Task 2 of the course</a>. Access may require signing in to OpenAI Academy.</p>
      </div>
    </main>
  );
}
