export { default as HardwareExperience } from "./components/HardwareExperience";
export { default as ServicesExperience } from "./components/ServicesExperience";
export { default as SoftwareExperience } from "./components/SoftwareExperience";
export { HARDWARE_BLUEPRINT_STAGES, type BlueprintStage } from "./data/hardware.data";
export { SOFTWARE_BLUEPRINT_STAGES } from "./data/software.data";
export {
  HARDWARE_SERVICES,
  SERVICE_CATEGORIES,
  SERVICE_CATEGORY_REGISTRY,
  SOFTWARE_SERVICES,
  findServicesByQuery,
  getServiceCategory,
  isServiceCategoryId,
} from "./data/services.data";
export type {
  ServiceCategory,
  ServiceCategoryId,
  ServiceGroupData,
  ServiceLookupMatch,
} from "./types/services.types";
