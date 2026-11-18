import { type InputProps, TextField } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel, {
	type FormControlLabelProps,
} from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
// import { Input } from "antd";
import type { Dayjs } from "dayjs";
import { useField, useFormikContext } from "formik";
import { useCallback, useMemo } from "react";
import {
	type InputFieldProps,
	SelectField,
	type SelectFieldProps,
} from "@/forms";

const InputField = <
	T extends { [key: string]: string | number | boolean },
	S extends { [key: string]: string | number | boolean | Dayjs },
>({
	validateFieldCondition,
	name,
	...props
}: InputFieldProps<T, S>) => {
	const [field, meta] = useField(name);
	const { values } = useFormikContext<S>();

	const isValidConditions = useMemo(() => {
		return validateFieldCondition?.(values) ?? true;
	}, [validateFieldCondition, values]);

	const memoProps = useMemo(() => {
		return props;
		// biome-ignore lint/correctness/useExhaustiveDependencies: props is ok
	}, [props]);

	const renderInputField = useCallback(() => {
		const { fieldType = "text", type, required = false, ...rest } = memoProps;
		const { error, touched } = meta;
		const errorText = error && touched ? error : "";

		const commonProps = {
			type,
			error: !!errorText,
			helperText: errorText,
			fullWidth: true,
			margin: "normal" as InputProps["margin"],
			required,
		};

		switch (fieldType) {
			case "select":
				return (
					<SelectField<T>
						{...field}
						{...rest}
						error={error}
						items={memoProps.items}
						valueResolver={
							memoProps.valueResolver as SelectFieldProps<T>["valueResolver"]
						}
						renderItemLabel={
							memoProps.renderItemLabel as SelectFieldProps<T>["renderItemLabel"]
						}
						required={required}
					/>
				);

			case "checkbox":
				return (
					<FormControl
						error={!!errorText}
						component="fieldset"
						variant="standard"
						required={required}
					>
						<FormControlLabel
							{...(rest as FormControlLabelProps)}
							control={<Checkbox />}
							checked={field.value}
							onChange={field.onChange}
							onBlur={field.onBlur}
							name={field.name}
							label={memoProps?.label || ""}
						/>
						{errorText && <FormHelperText>{errorText}</FormHelperText>}
					</FormControl>
				);

			default:
				// return (
				// 	<Input
				// 		status={error ? "error" : undefined}
				// 		{...field}
				// 		{...rest}
				// 		{...{ ...commonProps, defaultValue: rest.defaultValue as string }}
				// 		placeholder={rest.label}
				// 	/>
				// );
				return <TextField {...field} {...rest} {...commonProps} />;
		}
	}, [field, meta, memoProps]);

	return <>{isValidConditions && renderInputField()}</>;
};

export default InputField;
