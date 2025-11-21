import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/shadcnui/card";
import UrlInputField from "@/components/UrlInputField";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "URL Shortener",
	description: "Home page of URL Shortener App",
};

const page = () => {
	return (
		<section className="flex h-[90dvh] items-center justify-center">
			<Card className="w-[400px]">
				<CardHeader className="flex flex-col items-center text-center">
					<CardTitle className="text-2xl">Shorten your URL</CardTitle>
					<p className="text-xs">
						Turn any long URL into a memorable short link in seconds
					</p>
				</CardHeader>
				<CardContent>
					<UrlInputField />
				</CardContent>
			</Card>
		</section>
	);
};

export default page;
