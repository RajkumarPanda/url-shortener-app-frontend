"use client";

import { inputFieldSchema, InputFieldType } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Loader } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "./shadcnui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "./shadcnui/field";
import { Input } from "./shadcnui/input";

const UrlInputField = () => {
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

			console.log(data); // log into the console

			reset(); // Resetting the input field after submission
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
					disabled={!isValid || isSubmitting}>
					{isSubmitting ? (
						<Loader className="animate-spin" />
					) : (
						<>
							<Link /> Generate
						</>
					)}
				</Button>
			</form>
		</>
	);
};

export default UrlInputField;
