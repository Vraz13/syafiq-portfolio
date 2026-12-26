export const site = {
	name: "Muhammad Firas Syafiq",
	positioning: "HR & Business Operations | People Analytics | Digital Transformation",
	headline: "Transforming People Operations Through Data, Technology & Process Design.",
	description:
		"HR and business operations, people analytics, HR technology, workflow automation, and business process improvement.",
	focusAreas: [
		"HR & Business Operations",
		"People Analytics",
		"HR Technology",
		"Digital Transformation",
		"Workflow Automation",
		"Business Process Improvement",
	],
	navigation: [
		{ href: "/", label: "Home" },
		{ href: "/about/", label: "About" },
		{ href: "/experience/", label: "Experience" },
		{ href: "/projects/", label: "Projects" },
		{ href: "/insights/", label: "Insights" },
		{ href: "/products/", label: "Products & Solutions" },
		{ href: "/collaborate/", label: "Collaborate" },
		{ href: "/contact/", label: "Contact" },
	],
} as const;

export const projectCategories = [
	"HR & People Operations",
	"Document Control",
	"Workflow & Automation",
	"Business Operations",
] as const;

export const productCategories = [
	"HR & People Operations",
	"Workflow & Automation",
	"Data & Analytics",
	"Business Operations",
	"Software & Digital Solutions",
] as const;

export const insightCategories = [
	"HR Technology",
	"HRIS",
	"People Analytics",
	"HR Operations",
	"Workflow Automation",
	"Digital Transformation",
	"AI in HR",
	"Business Process Improvement",
] as const;

export const collaborationAreas = [
	"HR Technology",
	"HRIS & HR Operations",
	"Workflow Automation",
	"People Analytics",
	"Business Process Improvement",
	"Digital Transformation",
	"Technology & Business Partnerships",
	"Speaking & Knowledge Sharing",
] as const;
