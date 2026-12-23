export type ServiceCategoryId = "software" | "hardware";

export interface ServiceGroupData {
  id: string;
  sectionId: string;
  title: string;
  description: string;
  items: readonly string[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  sectionId: string;
  divisionCode: string;
  title: string;
  description: string;
  explorationLabel: string;
  href: string;
  switchTarget: ServiceCategoryId;
  switchLabel: string;
  switchAlignment: "left" | "right";
  groups: readonly ServiceGroupData[];
}

export interface ServiceLookupMatch {
  categoryId: ServiceCategoryId;
  categoryTitle: string;
  groupId: string;
  groupTitle: string;
  matchedItems: readonly string[];
  href: string;
}
