import type { OpenSourceWork } from "./types";

/**
 * Open-source work: projects I maintain (by slug) and pull requests to other
 * people's projects. Status and dates were checked on GitHub on 2026-12-16;
 * update a contribution's `status` and `date` when it is merged.
 */
export const openSource: OpenSourceWork = {
  maintained: ["bugbout"],
  contributions: [
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/310",
      title: "Keep a model Starting until its endpoint picker is ready",
      summary:
        "A model reported Ready as soon as its own pods were up, while its endpoint picker was still starting, so every request to it got a 500. The Go operator now keeps it at Starting, with a reason that names the picker's Deployment.",
      status: "merged",
      date: "Dec 2026",
      tech: ["Go", "Kubernetes", "Envoy"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/330",
      title: "Count tokens for every model in the usage console",
      summary:
        'Tokens came from the cost queries, so a model without a price showed its requests with 0 tokens. Tokens now come from the token meter, and served requests with no price show "No price" instead of $0.',
      status: "merged",
      date: "Dec 2026",
      tech: ["Go", "TypeScript", "OpenMeter"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/249",
      title: "Fail the default image check on a mapping without a repository",
      summary:
        "A misspelled repository key made the check skip that image and pass. A mapping without a repository now fails with its path in the error, and a test covers misspelled, missing and empty keys.",
      status: "merged",
      date: "Dec 2026",
      tech: ["Go", "Helm"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/251",
      title:
        "Check that the operator can grant the endpoint picker's permissions",
      summary:
        "A Go test builds the endpoint picker's Role and checks every rule against the operator's ClusterRole in both the dev manifest and the rendered Helm chart, so a missing permission fails the test.",
      status: "merged",
      date: "Dec 2026",
      tech: ["Go", "Kubernetes RBAC", "Helm"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/331",
      title: "Run the dev tooling on macOS",
      summary:
        "Local builds on a Mac stopped twice: Docker's legacy builder dropped the operator's Go files, and a script used a command that macOS's bash 3.2 lacks. The builds now require BuildKit, and the scripts and their tests run on bash 3.2.",
      status: "merged",
      date: "Dec 2026",
      tech: ["Bash", "Docker", "Make"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/nebari-infrastructure-core",
      url: "https://github.com/nebari-dev/nebari-infrastructure-core/pull/775",
      title: "Keep the Argo CD sign-in secret stable across deploys",
      summary:
        "Each deploy generated a new OIDC client secret, so after a Helm upgrade Argo CD and Keycloak disagreed and single sign-on failed. Deploys now reuse the stored secret and save any new one before installing.",
      status: "merged",
      date: "Nov 2026",
      tech: ["Go", "Argo CD", "Keycloak"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/186",
      title: "Restore the default Endpoint Picker image",
      summary:
        "Fresh installs failed because an upstream image was renamed. The defaults now point at the new image, and a CI job checks that every default image is still published.",
      status: "merged",
      date: "Nov 2026",
      tech: ["Go", "Helm", "GitHub Actions"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/llm-serving-pack",
      url: "https://github.com/nebari-dev/llm-serving-pack/pull/179",
      title: "Report missing provider credentials in model status",
      summary:
        "A model served through an external provider could show Ready while every request failed with 401. The Go operator now reports why in a status condition and re-checks only the models whose Secret changed.",
      status: "merged",
      date: "Oct 2026",
      tech: ["Go", "Kubernetes", "controller-runtime"],
    },
    {
      project: "OpenTeams Collab Hub",
      repo: "openteams-ai/collab-hub-pack",
      url: "https://github.com/openteams-ai/collab-hub-pack/pull/79",
      title: "Live PostgreSQL tests for frame-group cleanup",
      summary:
        "Opt-in tests against a real PostgreSQL database for the JSONB membership lookup, its GIN index and multi-tenant cleanup when a frame is deleted, which were only covered in memory before.",
      status: "merged",
      date: "Sep 2026",
      tech: ["Python", "PostgreSQL", "pytest"],
    },
    {
      project: "DNAForge",
      repo: "humic-labs/dnaforge-app",
      url: "https://github.com/humic-labs/dnaforge-app/pull/52",
      title: "Test tab-separated FASTA headers and the strict parsing mode",
      summary:
        "Tests that put headers with a tab or mixed whitespace after the identifier through the single and multi-FASTA parsers, with a byte-order mark and CRLF or bare CR line endings, and cover the parser's strict complete mode. The parser file reaches 100% coverage.",
      status: "open",
      date: "Nov 2026",
      tech: ["TypeScript", "Vitest", "FASTA"],
      award: "$100 prize · AI × Biology Hackathon",
    },
    {
      project: "Gorilla (Berkeley Function Calling Leaderboard)",
      repo: "ShishirPatil/gorilla",
      url: "https://github.com/ShishirPatil/gorilla/pull/1365",
      title: "Fix a BFCL CLI crash on a missing audio dependency",
      summary:
        "Even bfcl --help failed unless an unrelated audio package was installed. The Qwen Agent import now waits until a Qwen handler starts, with a regression test.",
      status: "open",
      date: "Sep 2026",
      tech: ["Python", "LLM evaluation"],
    },
    {
      project: "Nebari",
      repo: "nebari-dev/data-science-pack",
      url: "https://github.com/nebari-dev/data-science-pack/pull/246",
      title: "Configurable shared memory for JupyterHub pods",
      summary:
        "User pods now get a memory-backed /dev/shm, sized per profile, so Ray and PyTorch DataLoader workers aren't held to Kubernetes' 64 MiB default.",
      status: "open",
      date: "Sep 2026",
      tech: ["Kubernetes", "Helm", "JupyterHub"],
    },
  ],
};
