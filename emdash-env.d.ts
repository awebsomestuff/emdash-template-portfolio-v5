/// <reference types="emdash/locals" />

import type { PortableTextBlock } from "emdash";

export interface Project {
	id: string;
	slug: string | null;
	status: string;
	title: string;
	description?: string;
	featured_image?: {
		id: string;
		src?: string;
		alt?: string;
		width?: number;
		height?: number;
	};
	content?: PortableTextBlock[];
	client?: string;
	year?: string;
	project_url?: string;
	createdAt: Date;
	updatedAt: Date;
	publishedAt: Date | null;
}

export interface Page {
	id: string;
	slug: string | null;
	status: string;
	title: string;
	content?: PortableTextBlock[];
	createdAt: Date;
	updatedAt: Date;
	publishedAt: Date | null;
}

declare module "emdash" {
	interface EmDashCollections {
		projects: Project;
		pages: Page;
	}
}
