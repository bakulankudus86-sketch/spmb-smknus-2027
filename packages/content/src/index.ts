import contract from "./content-contract.json";

type DeepMutable<T> = T extends readonly (infer Item)[]
	? DeepMutable<Item>[]
	: T extends null
		? string | null
	: T extends object
		? { -readonly [Key in keyof T]: DeepMutable<T[Key]> }
		: T extends string
			? string
			: T;

export type SiteContent = DeepMutable<typeof contract>;
export type Program = SiteContent["programs"][number];
export type ContentContract = SiteContent;

export { contract };