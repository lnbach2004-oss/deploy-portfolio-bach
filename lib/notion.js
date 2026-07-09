const NOTION_VERSION = "2022-06-28";

// In dev, always fetch fresh so Notion edits show up on the next reload
// without restarting the server. In production, cache for 1 hour (ISR).
const REVALIDATE_SECONDS = process.env.NODE_ENV === "development" ? 0 : 3600;

async function queryDatabase(databaseId) {
  const token = process.env.NOTION_TOKEN;
  if (!token || !databaseId) return [];

  try {
    const res = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page_size: 100 }),
      cache: REVALIDATE_SECONDS === 0 ? "no-store" : undefined,
      next: REVALIDATE_SECONDS === 0 ? undefined : { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      console.error("Notion query failed:", databaseId, res.status, await res.text());
      return [];
    }
    const data = await res.json();
    return data.results || [];
  } catch (err) {
    console.error("Notion query error:", databaseId, err);
    return [];
  }
}

function getTitle(page, prop) {
  return (
    page.properties?.[prop]?.title?.map((t) => t.plain_text).join("") || ""
  );
}
function getText(page, prop) {
  return (
    page.properties?.[prop]?.rich_text?.map((t) => t.plain_text).join("") || ""
  );
}
function getNumber(page, prop) {
  return page.properties?.[prop]?.number ?? 0;
}
function getMultiSelect(page, prop) {
  return page.properties?.[prop]?.multi_select?.map((o) => o.name) || [];
}
function getFileUrl(page, prop) {
  const files = page.properties?.[prop]?.files;
  if (!files || files.length === 0) return null;
  const f = files[0];
  return f.external?.url || f.file?.url || null;
}

export async function getProjects() {
  const pages = await queryDatabase(process.env.NOTION_DB_PROJECTS);
  return pages
    .map((p) => ({
      title: getTitle(p, "Name"),
      idx: getText(p, "Idx Label"),
      order: getNumber(p, "Order"),
      role: getText(p, "Role"),
      client: getText(p, "Client"),
      team: getText(p, "Team"),
      typeLabel: getText(p, "Type Label") || "Type",
      type: getText(p, "Type Value"),
      problem: getText(p, "Problem"),
      whatIDid: getText(p, "What I Did"),
      result: getText(p, "Result"),
      image1: getFileUrl(p, "Image 1"),
      image2: getFileUrl(p, "Image 2"),
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getAbout() {
  const pages = await queryDatabase(process.env.NOTION_DB_ABOUT);
  return pages
    .map((p) => ({
      tag: getTitle(p, "Tag"),
      order: getNumber(p, "Order"),
      content: getText(p, "Content"),
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getHonors() {
  const pages = await queryDatabase(process.env.NOTION_DB_HONOR);
  return pages
    .map((p) => ({
      category: getTitle(p, "Category"),
      order: getNumber(p, "Order"),
      title: getText(p, "Title"),
      description: getText(p, "Description"),
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getSkillGroups() {
  const pages = await queryDatabase(process.env.NOTION_DB_SKILLS);
  return pages
    .map((p) => ({
      group: getTitle(p, "Group"),
      order: getNumber(p, "Order"),
      tags: getMultiSelect(p, "Tags"),
    }))
    .sort((a, b) => a.order - b.order);
}
