import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { insightCategories, productCategories, projectCategories } from "./data/site";

const projects = defineCollection({
	loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
	schema: z.object({
		status: z.enum(["draft", "published"]),
		sortOrder: z.number().default(100),
		caseStudy: z.boolean().default(true),
		homepageFeature: z.boolean().default(false),
		title: z.string(),
		category: z.enum(projectCategories),
		summary: z.string(),
		portfolioStatus: z.string(),
		evidenceStatus: z.enum(["artifact-backed", "self-reported", "mixed", "supporting-only"]),
		disclosure: z.enum(["owner-review", "internal-only"]).default("owner-review"),
		visuals: z
			.array(
				z.object({
					src: z.string(),
					alt: z.string(),
					label: z.string(),
					type: z.enum(["cover", "architecture", "workflow", "interface"]),
					isConcept: z.boolean().default(false),
				}),
			)
			.default([]),
		context: z.string().optional(),
		problem: z.string().optional(),
		objectives: z.array(z.string()).default([]),
		solution: z.string().optional(),
		systemArchitecture: z.string().optional(),
		workflow: z.string().optional(),
		flowSteps: z
			.array(
				z.object({
					label: z.string(),
					detail: z.string(),
					state: z.enum(["artifact", "reported", "unverified"]),
				}),
			)
			.default([]),
		contribution: z.string().optional(),
		tools: z.array(z.string()).default([]),
		implementation: z.string().optional(),
		designDecisions: z.array(z.string()).default([]),
		challenges: z.string().optional(),
		outcomes: z.array(z.string()).default([]),
		evidenceNotes: z.array(z.string()).default([]),
		lessons: z.string().optional(),
		futureOpportunities: z.string().optional(),
		demoUrl: z.string().url().optional(),
		sourceUrl: z.string().url().optional(),
		related: z.array(z.string()).default([]),
	}),
});

const insights = defineCollection({
	loader: glob({ base: "./src/content/insights", pattern: "**/*.md" }),
	schema: z.object({
		status: z.enum(["draft", "published"]),
		title: z.string(),
		summary: z.string(),
		category: z.enum(insightCategories),
		publishedAt: z.coerce.date().optional(),
	}),
});

const products = defineCollection({
	loader: glob({ base: "./src/content/products", pattern: "**/*.md" }),
	schema: z.object({
		status: z.enum(["draft", "published"]),
		name: z.string(),
		category: z.enum(productCategories),
		summary: z.string(),
		problem: z.string().optional(),
		targetUsers: z.array(z.string()).default([]),
		features: z.array(z.string()).default([]),
		previewImage: z.string().optional(),
		previewAlt: z.string().optional(),
		previewIsConcept: z.boolean().default(false),
		productStatus: z.enum(["Concept", "In Development", "Beta", "Available"]),
		price: z.string().optional(),
		demoAvailable: z.boolean().default(false),
	}),
});

export const collections = { projects, insights, products };
