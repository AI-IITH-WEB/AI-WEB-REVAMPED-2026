import SmartLink from "@/components/common/SmartLink";
import PageTemplate from "@/components/layout/PageTemplate";
import { navigation } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const NotFoundPage = () => {
  usePageMeta("Page Not Found", "This page does not exist.");

  return (
    <PageTemplate title="Page Not Found">
      <p>
        The address may have changed. Go to the{" "}
        <SmartLink href="/">home page</SmartLink>, or continue from one of these
        pages.
      </p>
      <ul className="prose-list mt-5">
        {navigation.map((item) => (
          <li key={item.path}>
            <SmartLink href={item.path}>{item.title}</SmartLink>
          </li>
        ))}
      </ul>
    </PageTemplate>
  );
};

export default NotFoundPage;
