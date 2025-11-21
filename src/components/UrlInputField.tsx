"use client";

import { kyClient } from "@/hooks/kyClient";
import { shortUrlAtom } from "@/lib/atom";
import { inputFieldSchema, InputFieldType } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom } from "jotai";
import { Copy, Link, Loader } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "./shadcnui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "./shadcnui/field";
import { Input } from "./shadcnui/input";

type ApiresponseType = {
	generatedShortUrl: string;
};

const UrlInputField = () => {
	const [shortUrl, setShortUrl] = useAtom(shortUrlAtom);

	// Initialize the useForn hook from react hook form
	const {
		control,
		handleSubmit,
		formState: { isSubmitting, isValid },
		reset,
	} = useForm({
		resolver: zodResolver(inputFieldSchema),
		defaultValues: {
			originalUrl: "",
		},
		mode: "all",
	});

	// Generate short URL handler function

	const UrlInputFieldHandler = async (data: InputFieldType) => {
		try {
			// Delaying the data submission
			await new Promise((r) => setTimeout(r, 1500));

			// Create a post request
			const response = await kyClient
				.post("shortUrl", { json: data })
				.json<ApiresponseType>();

			if (!response) {
				throw new Error("something went wrong");
			}

			// Destructure the data from response object
			const { generatedShortUrl } = response;

			setShortUrl(generatedShortUrl); // store the value

			console.log(response); // log into the console

			reset(); // Resetting the input field after submission
			//
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<>
			<form
				onSubmit={handleSubmit(UrlInputFieldHandler)}
				className="grid gap-5"
				noValidate>
				<FieldGroup>
					<Controller
						name="originalUrl"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor={field.name}>Enter the URL</FieldLabel>
								<Input
									id={field.name}
									{...field}
									aria-invalid={fieldState.invalid}
									placeholder="Example : https://google.com/xyz"
									autoComplete="originalUrl"
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>
				</FieldGroup>
				<Button
					type="submit"
					disabled={!isValid || isSubmitting}
					className="cursor-pointer">
					{isSubmitting ? (
						<>
							<Loader className="animate-spin" /> Generating
						</>
					) : (
						<>
							<Link /> Generate
						</>
					)}
				</Button>
			</form>

			{shortUrl && (
				<div className="mt-5 grid gap-2">
					<p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
						Your short link is ready 🔗
					</p>

					<div className="grid grid-cols-4 gap-3">
						<input
							readOnly
							value={shortUrl}
							className="disabled col-span-3 h-9 rounded-md border border-blue-600 bg-blue-50 px-4 text-sm text-blue-700 shadow-inner selection:bg-green-500 focus:outline-none dark:border-blue-600 dark:bg-blue-900/20 dark:text-blue-300"
						/>
						<button className="flex h-9 cursor-pointer items-center justify-center gap-1 rounded-md bg-blue-500 to-blue-500 text-sm text-white hover:bg-blue-600">
							<Copy size={15} />
							Copy
						</button>
					</div>
				</div>
			)}
		</>
	);
};

export default UrlInputField;
