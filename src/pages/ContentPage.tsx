import ContentBlocks from "@/components/content/ContentBlocks";
import PageTemplate from "@/components/layout/PageTemplate";
import type { DepartmentPage } from "@/data/departmentPages";
import { usePageMeta } from "@/hooks/usePageMeta";

/** A page whose text comes from `src/data/pages`. */
const ContentPage = ({ page }: { page: DepartmentPage }) => {
  const { title, intro, blocks } = page.content;
  usePageMeta(title, page.description, page.path);

  return (
    <PageTemplate
      title={title}
      parent={page.parent}
      intro={intro && <p>{intro}</p>}
    >
      <ContentBlocks blocks={blocks} />
    </PageTemplate>
  );
};

export default ContentPage;
