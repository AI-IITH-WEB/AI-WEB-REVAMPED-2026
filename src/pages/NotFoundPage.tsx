import SmartLink from "@/components/common/SmartLink";
import { navigation, SITE_ORIGIN } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const NotFoundPage = () => {
  usePageMeta("Page not found", "This page does not exist.");

  return (
    <div className="container-page py-20">
      <h1 className="font-serif text-4xl font-bold text-primary">
        Page not found
      </h1>
      <p className="mt-4 max-w-prose">
        The address may have changed, or the page may still be on the{" "}
        <SmartLink href={`${SITE_ORIGIN}/index.html`}>
          existing department website
        </SmartLink>
        . You can also continue from one of these pages.
      </p>
      <ul className="mt-6 space-y-2">
        {navigation.map((item) => (
          <li key={item.path}>
            <SmartLink href={item.path}>{item.title}</SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotFoundPage;
