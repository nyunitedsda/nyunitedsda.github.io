import { Typography } from "antd";
import type { FormikHelpers } from "formik";
import { useSnackbar } from "notistack";
import { type CSSProperties, useCallback, useMemo } from "react";
import { createEntity, updateEntity } from "@/api";
import { CoreForm, type EntityEditorProps, FormContainer } from "@/forms";

const titleSx: CSSProperties = {
	position: "sticky",
	top: 0,
	backgroundColor: "inherit",
	zIndex: 1,
};

const EntityEditor = <T extends { id?: number }>({
	entity,
	id,
	fields,
	validationSchema,
	defaultValues,
	children,
	cancelButtonText,
	submitButtonText,
	onSuccess,
	title,
	onCancel,
}: EntityEditorProps<T>) => {
	const { enqueueSnackbar } = useSnackbar();
	const isEditMode = useMemo(() => !!id, [id]);

	const handleSubmit = useCallback(
		async (values: T, formikHelpers: FormikHelpers<T>) => {
			try {
				let result: T;

				if (isEditMode && id) {
					// Update existing data
					result = await updateEntity<T & { id: number }>(
						entity,
						id,
						values as T & { id: number },
					);

					enqueueSnackbar(`${entity} updated successfully`, {
						variant: "success",
					});
				} else {
					// Create new data
					result = await createEntity<T>(entity, values as Omit<T, "id">);
					enqueueSnackbar(`New ${entity} created successfully`, {
						variant: "success",
					});
				}

				if (onSuccess) {
					onSuccess(result);
				}
			} catch (err: any) {
				if (err.formikError) {
					formikHelpers.setErrors(err.formikError);
				}

				enqueueSnackbar(
					`Failed to ${isEditMode ? "update" : "create"} ${entity}: ${err.message || err || "Unknown error"}`,
					{ variant: "error" },
				);
			}
		},
		[enqueueSnackbar, onSuccess, isEditMode, entity, id],
	);

	// Default submit button text based on mode if not provided
	const buttonText = useMemo(
		() =>
			submitButtonText ??
			(isEditMode ? `Update ${entity}` : `Create ${entity}`),
		[submitButtonText, isEditMode, entity],
	);

	return (
		<>
			{title && (
				<Typography.Title level={5} style={titleSx}>
					{title}
				</Typography.Title>
			)}

			<FormContainer
				initialValues={defaultValues}
				validationSchema={validationSchema}
				onSubmit={handleSubmit}
				submitButtonText={buttonText}
				onCancel={onCancel}
				cancelButtonText={cancelButtonText}
			>
				{children}
			</FormContainer>

			<CoreForm 
			actions={[]} 
			fields={fields ?? []}


			/>
		</>
	);
};

export default EntityEditor;
