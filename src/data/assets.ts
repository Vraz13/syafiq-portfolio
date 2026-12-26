import { achievements, credentials, education } from "./education";
import { experience, organizationalExperience } from "./experience";

export type AssetStatus = "Available" | "Missing" | "Needs Approval";

export interface VisualAsset {
	filename: string;
	src: string | null;
	status: AssetStatus;
	alt: string;
	caption: string;
}

export const portraitAsset: VisualAsset = {
	filename: "profile/muhammad-firas-syafiq-portrait.jpg",
	src: "/images/profile/muhammad-firas-syafiq-portrait.jpg",
	status: "Available",
	alt: "Professional portrait of Muhammad Firas Syafiq.",
	caption: "Authentic portrait supplied by Muhammad Firas Syafiq.",
};

const companyLogoFiles: Record<string, string> = {
	"Doo Group": "doo-group-logo.svg",
	"Ace Engineering & Construction (SAR Alamgir)": "ace-engineering-construction-logo.svg",
	"Nestlé Indonesia": "nestle-indonesia-logo.svg",
	"TMF Group South East Asia": "tmf-group-logo.svg",
	"PT Adhi Karya (Persero) Tbk": "adhi-karya-logo.svg",
};

export const companyWordmarks = experience.map((employer) => ({
	name: employer.organization,
	logoFilename: `companies/${companyLogoFiles[employer.organization]}`,
	logoSrc: null,
	alt: `Official ${employer.organization} logo.`,
	status: "Needs Approval" as const,
}));

const certificateFiles = [
	"certificates/bachelor-of-management-ipb-university.jpg",
	"certificates/toefl-itp-lia-2024.jpg",
	"certificates/linkedin-coaching-skills-for-leaders-and-managers.png",
	"certificates/linkedin-performance-management.png",
	"certificates/linkedin-facilitation-skills.png",
	"certificates/linkedin-be-the-manager-people-wont-leave.png",
	"certificates/coursera-business-analysis-process-management.jpg",
	"certificates/linkedin-learning-people-analytics.jpg",
];

const credentialSrcs = [
	"/images/certificates/toefl-itp-lia-2024.jpg",
	"/images/certificates/linkedin-coaching-skills-for-leaders-and-managers.png",
	"/images/certificates/linkedin-performance-management.png",
	"/images/certificates/linkedin-facilitation-skills.png",
	"/images/certificates/linkedin-be-the-manager-people-wont-leave.png",
	"/images/certificates/coursera-business-analysis-process-management.jpg",
	"/images/certificates/linkedin-learning-people-analytics.jpg",
];

export const certificateAssets = [
	{
		title: education.degree,
		detail: `${education.institution} · ${education.period}`,
		filename: certificateFiles[0],
		src: "/images/certificates/bachelor-of-management-ipb-university.jpg",
		status: "Available" as const,
		alt: `Original ${education.degree} certificate from ${education.institution}.`,
		caption: "Public degree preview with the national ID, personal registration number, and signature identifiers masked.",
	},
	...credentials.map((credential, index) => ({
		title: credential.name,
		detail: credential.detail,
		filename: certificateFiles[index + 1],
		src: credentialSrcs[index],
		status: (credentialSrcs[index] ? "Available" : "Missing") as AssetStatus,
		alt: `Original ${credential.name} certificate.`,
		caption: credentialSrcs[index]
			? index === 0
				? "Public TOEFL preview with date of birth and test registration identifiers masked."
				: "Certificate identifier masked for public display; course title and completion date are retained."
			: "Upload an unaltered original certificate only if approved for public display.",
	})),
];

const achievementFiles = [
	"achievements/bright-scholarship-bri.jpg",
	"achievements/national-business-plan-competition-semarang-2022.jpg",
	"achievements/national-business-pitching-day-best-speaker-2022.jpg",
	"achievements/ipb-business-competition-b2b-2023.jpg",
	"achievements/diponegoro-business-plan-top-five-2023.jpg",
	"achievements/pkm-pm-project-leader-2023.jpg",
	"achievements/p2mw-project-leader-2023.jpg",
];

export const achievementAssets = achievements.map((title, index) => ({
	title,
	filename: achievementFiles[index],
	src:
		index === 1
			? "/images/achievements/national-business-plan-competition-semarang-2022.jpg"
			: index === 2
				? "/images/achievements/national-business-pitching-day-best-speaker-2022.jpg"
				: index === 5
					? "/images/achievements/pkm-pm-project-leader-2023.jpg"
					: index === 6
						? "/images/achievements/p2mw-project-leader-2023.jpg"
						: null,
	status: ([1, 2, 5, 6].includes(index) ? "Available" : "Missing") as AssetStatus,
	alt: `Original documentation for ${title}.`,
	caption:
		index === 1
			? "Original 1st-place National Business Plan Competition certificate supplied."
			: index === 2
				? "Original Best Speaker certificate supplied; third-party identifiers and QR codes have been masked."
				: index === 5
					? "Original PKM-PM project certificate supplied; recognition is presented as documented."
					: index === 6
						? "Original P2MW 2023 certificate supplied; the certificate identifier and signer details have been masked."
						: "Recognition is transcribed from the supplied CV; original visual pending.",
}));

const communityFiles: Record<string, string> = {
	"IPB Finance Club": "community/ipb-finance-club-2022-2023.jpg",
	"Eksdetiga Creative Space": "community/eksdetiga-creative-space-2021-2022.jpg",
	"Relawan Muda Haurgeulis": "community/relawan-muda-haurgeulis-2019-2021.jpg",
};

export const communityAssets = organizationalExperience.map((record) => ({
	...record,
	filename: communityFiles[record.organization],
	src: null,
	status: "Missing" as const,
	alt: `Original event or activity photo for ${record.organization}.`,
	caption: "Role and dates are CV-documented; original event visual pending.",
}));

export const projectImageAssets: VisualAsset[] = [
	{
		filename: "projects/sales-onboarding-analysis-original.png",
		src: "/images/projects/sales-onboarding-analysis-original.png",
		status: "Available",
		alt: "Original sales onboarding analysis dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
	{
		filename: "projects/sales-onboarding-dashboard-original.png",
		src: "/images/projects/sales-onboarding-dashboard-original.png",
		status: "Available",
		alt: "Original sales onboarding dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
	{
		filename: "projects/sales-roster-dashboard-original.png",
		src: "/images/projects/sales-roster-dashboard-original.png",
		status: "Available",
		alt: "Original sales roster dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
	{
		filename: "projects/hr-back-office-dashboard-original.png",
		src: "/images/projects/hr-back-office-dashboard-original.png",
		status: "Available",
		alt: "Original HR back-office reporting dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
	{
		filename: "projects/morning-briefing-monitor-original.png",
		src: "/images/projects/morning-briefing-monitor-original.png",
		status: "Available",
		alt: "Original morning briefing monitoring dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
	{
		filename: "projects/morning-briefing-database-original.png",
		src: "/images/projects/morning-briefing-database-original.png",
		status: "Available",
		alt: "Original morning briefing database dashboard approved for portfolio display.",
		caption: "Approved original dashboard capture.",
	},
];

export const projectEvidenceUploadAssets = [
	{
		filename: "projects/hr-operations-dashboard-sanitized.png",
		status: "Needs Approval" as const,
	},
	{
		filename: "projects/document-numbering-workflow-sanitized.png",
		status: "Needs Approval" as const,
	},
	{
		filename: "projects/staff-listing-field-mapping-sanitized.png",
		status: "Needs Approval" as const,
	},
];
