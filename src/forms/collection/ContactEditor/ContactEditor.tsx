import { ProjectModal } from "@components/ProjectModal";
import { contactSchema, type EditorProps } from "@forms/collection";
import { EntityEditor } from "@forms/EntityEditor";
import { InputField } from "@forms/Input";
import { initialContactInfo } from "@test/mock_data";
import { type FC, useMemo } from "react";
import type { ContactInfoDT } from "@/api";
import { CONTACT_EDITOR_CONSTANTS } from "@/constants";
import { contactFormFields } from "@/forms/antForms/contact";

const ContactEditor: FC<EditorProps<ContactInfoDT>> = ({
	open,
	data,
	onClose,
	onSuccess,
}) => {
	const {
		EDIT_TITLE,
		ADD_TITLE,
		ENTITY_NAME,
		BUTTON_TEXT,
		EMAIL_LABEL,
		PHONE_LABEL,
		STREET_LABEL,
		CITY_LABEL,
		ZIP_CODE_LABEL,
		COUNTRY_LABEL,
		MAIL_ADDRESS_LABEL,
		MAILING_RECIPIENT_LABEL,
		CONTACT_NAME,
	} = CONTACT_EDITOR_CONSTANTS;

	const { initialValues, title } = useMemo(
		() =>
			data && Object.hasOwn(data, "id")
				? {
						initialValues: data,
						title: EDIT_TITLE,
					}
				: {
						initialValues: initialContactInfo,
						title: ADD_TITLE,
					},
		[data],
	);

	return (
		<ProjectModal open={open} onClose={onClose}>
			<EntityEditor
				defaultValues={initialValues}
				entity={ENTITY_NAME}
				fields={contactFormFields}
				id={data?.id}
				submitButtonText={BUTTON_TEXT}
				title={title}
				validationSchema={contactSchema}
				onCancel={onClose}
				onSuccess={(data) => {
					if (onSuccess) {
						onSuccess(data as ContactInfoDT);
					}
				}}
			>
				<InputField
					name="contact_name"
					label={CONTACT_NAME}
					fieldType="text"
					placeholder="Enter name"
				/>

				<InputField
					name="email"
					label={EMAIL_LABEL}
					fieldType="text"
					type="email"
					placeholder="Enter email address"
				/>

				<InputField
					name="phone"
					label={PHONE_LABEL}
					fieldType="text"
					type="phone"
					placeholder="Enter phone number"
				/>

				<InputField
					name="street"
					label={STREET_LABEL}
					fieldType="text"
					placeholder="Enter street address"
				/>

				<InputField
					name="city"
					label={CITY_LABEL}
					fieldType="text"
					placeholder="Enter city"
				/>

				<InputField
					name="zip_code"
					label={ZIP_CODE_LABEL}
					fieldType="text"
					placeholder="Enter ZIP/postal code"
				/>

				<InputField
					name="country"
					label={COUNTRY_LABEL}
					fieldType="text"
					placeholder="Enter country"
				/>

				<InputField
					name="mail_address"
					label={MAIL_ADDRESS_LABEL}
					fieldType="text"
					placeholder="Enter mailing address (optional)"
				/>

				<InputField
					name="mailing_recipient"
					label={MAILING_RECIPIENT_LABEL}
					fieldType="text"
					placeholder="Enter mailing recipient name (optional)"
				/>

				<InputField
					name="is_default"
					label="Default Contact"
					defaultValue={false}
					fieldType="checkbox"
					placeholder="Set as default contact"
				/>
			</EntityEditor>
		</ProjectModal>
	);
};

export default ContactEditor;
