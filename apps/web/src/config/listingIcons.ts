import {
  AirVent,
  ArrowUpDown,
  Bath,
  BedDouble,
  Building,
  Building2,
  DoorOpen,
  House,
  KeyRound,
  LandPlot,
  LayoutGrid,
  Scaling,
  Sofa,
  SquareParking,
  Sun,
  Trees,
  Users,
  Warehouse,
  Waves,
  WavesLadder,
  type LucideIcon,
} from 'lucide-react';
import type { Feature, Mode, PropertyType } from '@/lib/data/vocabulary';

/** Icons of the Properties page and listing cards (lucide, drawn with the brand's thin line). */
export const modeIcons: Record<'all' | Mode, LucideIcon> = {
  all: LayoutGrid,
  buy: House,
  rent: KeyRound,
  stay: BedDouble,
};

export const propertyTypeIcons: Record<'all' | PropertyType, LucideIcon> = {
  all: LayoutGrid,
  apartment: Building2,
  villa: House,
  riad: DoorOpen,
  penthouse: Building,
  townhouse: Warehouse,
};

export const featureIcons: Record<Feature, LucideIcon> = {
  'sea-view': Waves,
  pool: WavesLadder,
  garden: Trees,
  terrace: Sun,
  parking: SquareParking,
  lift: ArrowUpDown,
  'air-con': AirVent,
  furnished: Sofa,
};

export const factIcons = {
  guests: Users,
  beds: BedDouble,
  baths: Bath,
  area: Scaling,
  plot: LandPlot,
} satisfies Record<string, LucideIcon>;
