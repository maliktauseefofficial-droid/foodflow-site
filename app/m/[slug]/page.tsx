import { headers } from "next/headers";
import CustomerMenu from "./CustomerMenu";
import { apiGet, apiPost } from "@/lib/api-client";
import { featuredMenuItems } from "@/lib/site-data";

export const dynamic = "force-dynamic";

type MenuPayload = {
  org: { id: string; name: string; type: string; city: string };
  qr: { id: string; qr_slug: string; label: string; type: string; table_number?: string | null; room_number?: string | null };
  menu: {
    id: string;
    name: string;
    categories: Array<{
      id: string;
      name: string;
      items: Array<{
        id: string;
        name: string;
        description: string;
        price: string | number;
        image_url: string | null;
        dietary_tags: string[];
        allergens: string[];
        spice_level: string;
        availability: boolean;
        bestseller: boolean;
        chef_pick: boolean;
      }>;
    }>;
  };
};

type ScanPayload = {
  session_id: string;
  org_id: string;
  menu: MenuPayload;
};

function fallbackMenu(slug: string): MenuPayload {
  return {
    org: { id: "demo-org", name: "Spice Route Kitchen", type: "restaurant", city: "Toronto" },
    qr: { id: "demo-qr", qr_slug: slug, label: slug === "room-204" ? "Room 204" : "Table 7", type: slug === "room-204" ? "room" : "table" },
    menu: {
      id: "demo-menu",
      name: "FoodFlow Smart Menu",
      categories: [
        {
          id: "demo-featured",
          name: "Featured",
          items: featuredMenuItems.map((item, index) => ({
            id: `demo-${index}`,
            name: item.name,
            description: item.description,
            price: Number(item.price.replace("$", "")),
            image_url: item.image,
            dietary_tags: item.tags,
            allergens: [],
            spice_level: item.tags.some((tag) => tag.toLowerCase().includes("spicy")) ? "hot" : "medium",
            availability: true,
            bestseller: item.tags.includes("Bestseller"),
            chef_pick: item.tags.includes("Chef pick"),
          })),
        },
      ],
    },
  };
}

export default async function MobileMenuPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let sessionId: string | null = null;
  let menu: MenuPayload;

  try {
    const headerStore = await headers();
    const scan = await apiPost<ScanPayload>(
      "/api/scan",
      {
        qr_slug: slug,
        user_agent: headerStore.get("user-agent") ?? "FoodFlow browser",
        locale: headerStore.get("accept-language") ?? "en-CA",
      },
      { cache: "no-store" }
    );
    sessionId = scan.session_id;
    menu = scan.menu;
  } catch {
    menu = await apiGet<MenuPayload>(`/api/menu/${slug}`, { cache: "no-store" }).catch(() => fallbackMenu(slug));
  }

  return <CustomerMenu qrSlug={slug} initialSessionId={sessionId} initialMenu={menu} />;
}
