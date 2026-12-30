import { navigation, type NavItem, type OptionalSection } from "@/content/site";
import { products } from "@/content/products";
import { writing } from "@/lib/content/writing";

export async function hasContent(section: OptionalSection): Promise<boolean> {
  switch (section) {
    case "/products":
      return products.length > 0;
    case "/writing":
      return (await writing.all()).length > 0;
  }
}

function isOptional(href: string): href is OptionalSection {
  return href === "/products" || href === "/writing";
}

/** The navigation without any section that is still empty. */
export async function getNavigation(): Promise<NavItem[]> {
  const shown = await Promise.all(
    navigation.map(({ href }) => (isOptional(href) ? hasContent(href) : true)),
  );
  return navigation.filter((_, index) => shown[index]);
}
