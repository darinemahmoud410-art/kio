export const KIO_NEXT_STARTER_REPO = "https://github.com/kio/next-starter";

export const STARTER_TEMPLATE_OPTIONS = [
    { key: "next", label: "Next.js Starter" },
    { key: "react", label: "React App Component" },
    { key: "node", label: "Node.js Express" },
    { key: "vue", label: "Vue.js Template" },
    { key: "angular", label: "Angular Starter" },
    { key: "python", label: "Python Script" },
] as const;

const REPO_BY_KEY: Record<string, string> = {
    next: KIO_NEXT_STARTER_REPO,
    react: `${KIO_NEXT_STARTER_REPO}#react`,
    node: `${KIO_NEXT_STARTER_REPO}#node`,
    vue: `${KIO_NEXT_STARTER_REPO}#vue`,
    angular: `${KIO_NEXT_STARTER_REPO}#angular`,
    python: `${KIO_NEXT_STARTER_REPO}#python`,
};

export function starterTemplateKeyToRepoUrl(key: string): string {
    const k = (key || "").trim();
    if (!k) return "";
    if (/^https?:\/\//i.test(k)) return k;
    return REPO_BY_KEY[k] ?? KIO_NEXT_STARTER_REPO;
}

export function repoUrlToStarterTemplateKey(url: string): string {
    const u = (url || "").trim();
    if (!u) return "";
    for (const [key, repo] of Object.entries(REPO_BY_KEY)) {
        if (u === repo.split("#")[0] || u.startsWith(repo.split("#")[0])) return key;
    }
    if (u.includes("next")) return "next";
    return "next";
}
