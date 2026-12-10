import type { ImageMetadata } from 'astro';

import heroResidence from '../assets/images/hero-residence.jpg';
import siteCrewPour from '../assets/images/site-crew-pour.jpg';
import safetyOfficer from '../assets/images/safety-officer.jpg';
import structuralRebar from '../assets/images/structural-rebar.jpg';
import groundFloorProgress from '../assets/images/ground-floor-progress.jpg';
import groundbreaking from '../assets/images/groundbreaking.jpg';
import blueprintsSeal from '../assets/images/blueprints-seal.jpg';
import draftingWorkstation from '../assets/images/drafting-workstation.jpg';
import interiorLiving from '../assets/images/interior-living.jpg';
import interiorDining from '../assets/images/interior-dining.jpg';
import interiorKitchen from '../assets/images/interior-kitchen.jpg';
import loftLoungeDay from '../assets/images/loft-lounge-day.jpg';
import loftLoungeEvening from '../assets/images/loft-lounge-evening.jpg';
import loftHearth from '../assets/images/loft-hearth.jpg';
import terraceView from '../assets/images/terrace-view.jpg';
import terraceLounge from '../assets/images/terrace-lounge.jpg';
import fitoutBathrooms from '../assets/images/fitout-bathrooms.jpg';
import ramosCorpuzRender from '../assets/images/ramos-corpuz-render.jpg';

/* ------------------------------------------------------------------ */
/*  HLTP Construction Services — Pampanga & Metro Manila              */
/*  Building your dreams with integrity.                              */
/* ------------------------------------------------------------------ */

export const company = {
	name: 'HLTP Construction Services',
	short: 'HLTP',
	sub: 'Construction',
	legal: 'HLTP Construction Services',
	tagline: 'Building your dreams with integrity.',
	credentials: 'DTI & BIR Registered',
	phone: '+63 917 312 4008',
	phoneHref: 'tel:+639173124008',
	email: 'info@hltpcs.com',
	altEmail: 'hltpconstructionservices@gmail.com',
	careersEmail: 'info@hltpcs.com',
	office: 'Block 7 Lot 1 Engineers Ville, Tangle, Mexico, Pampanga 2021',
	shortOffice: 'Mexico, Pampanga',
	region: 'Pampanga, Central Luzon & Metro Manila',
	hours: 'Always open (inquiries & site visits by appointment)',
	description:
		'HLTP Construction Services is a DTI & BIR registered Design & Build contractor based in Mexico, Pampanga, serving Central Luzon and Metro Manila. One team from concept to completion.',
	socials: [
		{ label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100065143225766' },
	],
};

export const nav = [
	{ label: 'Company', href: '#company' },
	{ label: 'Services', href: '#services' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Process', href: '#process' },
	{ label: 'Safety', href: '#safety' },
	{ label: 'Contact', href: '#contact' },
];

export const images = {
	hero: heroResidence,
	crewLineup: siteCrewPour,
	concretePour: groundFloorProgress,
	frameWorker: structuralRebar,
	workersSunset: safetyOfficer,
	siteCrew: draftingWorkstation,
	craneLow: groundbreaking,
};

/** Key figures shown in the hero strip. */
export const figures = [
	{ value: 100, suffix: '%', label: 'DTI & BIR registered construction contractor' },
	{ value: 5, suffix: '', label: 'Core design, permit & build disciplines in-house' },
	{ value: 1, suffix: '', label: 'Unified team from concept to completion' },
	{ value: 24, suffix: '/7', label: 'Open for inquiries across Pampanga & Manila' },
];

export interface Service {
	code: string;
	title: string;
	summary: string;
	scope: string[];
	image: ImageMetadata;
	alt: string;
}

export const services: Service[] = [
	{
		code: 'DB',
		title: 'Design and build',
		summary:
			'End-to-end residential, commercial, and mixed-use construction handled by one team — from early planning and drawings straight through full site execution and key turnover.',
		scope: ['Concept to completion', 'Residential & commercial', 'Site management', 'Turnkey handover'],
		image: ramosCorpuzRender,
		alt: '3D exterior perspective of a modern three-storey residence designed and built by HLTP Construction Services',
	},
	{
		code: 'AP',
		title: 'Architectural planning & design',
		summary:
			'Interior and exterior architectural design focused on smart space planning, natural light, layout optimization, and functional solutions tailored to your lot and lifestyle.',
		scope: ['Interior & exterior', 'Space planning', 'Layout optimization', 'Functional design'],
		image: blueprintsSeal,
		alt: 'Printed ground floor architectural blueprints reviewed with scale ruler, dry seal, and 3D CAD workstation',
	},
	{
		code: 'CD',
		title: 'Construction drawings & permits',
		summary:
			'Complete architectural, structural, electrical, and plumbing plans drafted in VectorWorks and AutoCAD, plus signed and sealed blueprints ready for building permit application.',
		scope: ['VectorWorks & AutoCAD', 'Signed & sealed plans', 'Permit application', 'Complete drawing sets'],
		image: draftingWorkstation,
		alt: 'Architect reviewing printed construction plans at an iMac displaying a 3D residential facade model',
	},
	{
		code: '3D',
		title: '3D models & visualization',
		summary:
			'Photorealistic 3D interior and exterior renderings, 3D models, and scale models that let you visualize every room, material, and elevation before construction begins.',
		scope: ['3D exterior renders', 'Interior perspectives', 'Scale models', 'Material visualization'],
		image: interiorLiving,
		alt: 'Photorealistic 3D interior perspective of a modern open-plan living room and kitchen by HLTP',
	},
	{
		code: 'FO',
		title: 'Interior fit-out & renovation',
		summary:
			'Complete residential and commercial interior fit-out and renovation — covering ceiling framing, electrical works, cabinetry, bathroom tiling, and clean final turnover.',
		scope: ['Residential fit-out', 'Renovation & remodeling', 'Tiling & finishing', 'Turnover-ready'],
		image: loftLoungeEvening,
		alt: 'Warm-lit modern interior lounge featuring vertical timber slats, natural stone cladding, and pendant lights',
	},
];

export type Sector = 'Residential' | 'Interior' | 'Fit-Out';

export interface Project {
	slug: string;
	title: string;
	location: string;
	year: number;
	sector: Sector;
	floorArea: string;
	duration: string;
	scope: string;
	summary: string;
	cover: ImageMetadata;
	coverAlt: string;
	detail: ImageMetadata;
	detailAlt: string;
}

export const projects: Project[] = [
	{
		slug: 'ramos-corpuz-residence',
		title: 'Ramos-Corpuz Residence',
		location: 'Sampaloc, Manila',
		year: 2026,
		sector: 'Residential',
		floorArea: '3-storey home',
		duration: 'Concept to build',
		scope: 'Design and build',
		summary:
			'Three spacious storeys of modern urban living with timber cladding, smart space planning, natural light, and functional layouts — carried from architectural 3D design and groundbreaking into full construction.',
		cover: ramosCorpuzRender,
		coverAlt: 'Modern three-storey facade of the Ramos-Corpuz Residence featuring warm wood cladding and dark stone accents',
		detail: groundbreaking,
		detailAlt: 'Ceremonial golden shovels lined up in front of the Ramos-Corpuz Residence groundbreaking ceremony banner',
	},
	{
		slug: 'sampaloc-modern-living',
		title: 'Sampaloc Modern Living Spaces',
		location: 'Sampaloc, Manila',
		year: 2026,
		sector: 'Residential',
		floorArea: 'Multi-level build',
		duration: 'Full execution',
		scope: 'Structural & finishing',
		summary:
			'Active multi-storey residential build in Sampaloc, Manila — moving systematically from foundation slabs and ground-floor columns to second-floor rebar reinforcement, formwork, and architectural finishing.',
		cover: structuralRebar,
		coverAlt: 'Second-floor steel rebar reinforcement and timber formwork on an active HLTP Construction Services site',
		detail: siteCrewPour,
		detailAlt: 'HLTP construction crew in hard hats working on slab reinforcement, rebar columns, and concrete mixing',
	},
	{
		slug: 'pampanga-courtyard-residence',
		title: 'Modern Courtyard Residence',
		location: 'Mexico, Pampanga',
		year: 2025,
		sector: 'Residential',
		floorArea: '2-storey home',
		duration: 'Design & 3D',
		scope: 'Architectural planning',
		summary:
			'A contemporary two-storey residence pairing clean cantilevered concrete framing with dark timber soffits, vertical privacy louvers, and an elevated second-floor lounge terrace.',
		cover: heroResidence,
		coverAlt: 'Two-storey modern residence facade at golden hour with warm timber ceiling soffits and black vertical gate',
		detail: terraceView,
		detailAlt: 'Elevated second-floor balcony lounge overlooking trees and city skyline at sunset',
	},
	{
		slug: 'unit-2-open-plan-home',
		title: 'Unit 2 Home & Open-Plan Living',
		location: 'Central Luzon',
		year: 2026,
		sector: 'Interior',
		floorArea: 'Residential unit',
		duration: 'Design to turnover',
		scope: 'Interior design & build',
		summary:
			'Designed for warm family living, combining an open-concept lounge, dining area, and marble-accented kitchen counter — carried from photorealistic 3D interior perspectives through final home turnover.',
		cover: interiorDining,
		coverAlt: 'HLTP 3D interior perspective of a modern dining room, kitchen bar, and living area',
		detail: interiorKitchen,
		detailAlt: 'HLTP 3D interior visualization of a compact modern kitchen with wood cabinetry and marble island',
	},
	{
		slug: 'angeles-industrial-loft',
		title: 'Stone & Timber Modern Loft',
		location: 'Angeles City, Pampanga',
		year: 2025,
		sector: 'Interior',
		floorArea: 'Living & lounge',
		duration: '3D visualization',
		scope: 'Interior architecture',
		summary:
			'An industrial-modern interior combining exposed brick and natural stone walls with floor-to-ceiling timber slats, custom mirror millwork, and warm architectural lighting.',
		cover: loftLoungeDay,
		coverAlt: 'Bright industrial-modern living room with exposed brick, natural stone wall, and vertical wood slats',
		detail: loftHearth,
		detailAlt: 'Feature wall in natural stacked stone with custom slatted wood mirror and brick hearth',
	},
	{
		slug: 'pampanga-interior-fitout',
		title: 'Residential Fit-Out & Renovation',
		location: 'Pampanga',
		year: 2025,
		sector: 'Fit-Out',
		floorArea: 'Full interior',
		duration: 'Fit-out to handover',
		scope: 'Fit-out & renovation',
		summary:
			'Full residential fit-out and renovation covering ceiling framing, electrical coordination, solid wood double doors, tiled bathrooms with glass enclosures, and final turnover preparation.',
		cover: terraceLounge,
		coverAlt: 'Timber-soffit balcony lounge with glass railing, pendant lamps, and warm wood wall cladding',
		detail: fitoutBathrooms,
		detailAlt: 'Newly finished wooden double doors opening into freshly tiled bathrooms prepared for turnover',
	},
];

export const process = [
	{
		title: 'Consultation & site assessment',
		weeks: 'Stage 01',
		text: 'Share your lot, goals, and budget. We discuss your vision, assess site conditions, and outline a clear scope for design, permits, and construction.',
	},
	{
		title: 'Architectural design & 3D renders',
		weeks: 'Stage 02',
		text: 'Our team develops interior and exterior layouts, space plans, and photorealistic 3D renderings so you can see and refine every detail before building.',
	},
	{
		title: 'Signed blueprints & permits',
		weeks: 'Stage 03',
		text: 'We prepare complete VectorWorks and AutoCAD construction drawings — architectural, structural, electrical, and plumbing — signed and sealed for building permit application.',
	},
	{
		title: 'Groundbreaking & construction',
		weeks: 'Stage 04',
		text: 'From groundbreaking and foundations to structural framing, masonry, and MEP works, one dedicated team manages daily site operations and safety.',
	},
	{
		title: 'Finishing & home turnover',
		weeks: 'Stage 05',
		text: 'Architectural finishes, fixtures, and final walkthroughs are completed with care so we can celebrate turning over a home built to last.',
	},
];

export const safety = [
	{ value: 100, decimals: 0, suffix: '%', label: 'DTI & BIR registered and code-compliant plans' },
	{ value: 100, decimals: 0, suffix: '%', label: 'Dedicated site supervision from groundbreaking to turnover' },
	{ value: 1, decimals: 0, suffix: ' team', label: 'Seamless coordination across design, engineering, and site crew' },
];

export const commitments = [
	{
		icon: 'helmet',
		title: 'Active site safety supervision',
		text: 'Consistent safety oversight and organized operations on site from foundation pour to final finishing.',
	},
	{
		icon: 'clipboard',
		title: 'Signed & sealed compliance',
		text: 'Complete architectural, structural, electrical, and plumbing blueprints prepared to local building codes.',
	},
	{
		icon: 'peso',
		title: 'Built with integrity',
		text: 'Transparent scopes, honest workmanship, and quality materials tailored to your budget and goals.',
	},
	{
		icon: 'wrench',
		title: 'One team, concept to completion',
		text: 'No handoff gaps between designer and builder — the same team plans, draws, renders, and constructs your project.',
	},
] as const;

export const testimonials = [
	{
		quote:
			'Seeing our Unit 2 home come together from the earliest stages to turnover day was a milestone worth celebrating. Every detail was built with care and integrity.',
		name: 'Mr. & Ms. Corpus',
		role: 'Homeowners',
		project: 'Unit 2 Home Turnover',
	},
	{
		quote:
			'From our architectural plans and 3D renders to the groundbreaking ceremony and multi-storey build in Sampaloc, having one responsive team made the entire process smooth.',
		name: 'Ramos-Corpuz Family',
		role: 'Residential clients',
		project: 'Ramos-Corpuz Residence',
	},
	{
		quote:
			'Their VectorWorks and AutoCAD drafting, signed permit blueprints, and on-site fit-out execution saved us weeks of coordination and delivered clean, turnover-ready rooms.',
		name: 'Pampanga Residential Client',
		role: 'Renovation & fit-out client',
		project: 'Residential Fit-Out & Renovation',
	},
];

export const projectTypes = [
	'Design and build (new home)',
	'Commercial or mixed-use',
	'Architectural plans & permits',
	'3D rendering & modeling',
	'Interior fit-out or renovation',
	'VectorWorks / AutoCAD drafting',
];

export const budgets = ['Under ₱2M', '₱2M to ₱5M', '₱5M to ₱15M', 'Above ₱15M', 'Plans / 3D only'];

export const openRoles = [
	'Site engineers',
	'Architects & CAD drafters',
	'Safety officers',
	'Skilled trades & foremen',
];

export const credits =
	'Project photography & 3D architectural visualizations: HLTP Construction Services.';
