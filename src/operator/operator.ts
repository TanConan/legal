// The person responsible for the projects: shown in the imprint and as the controller in the privacy policy.
// The values never live in the repository; they are read from environment variables at build time (plugins/operator.ts).

export interface Operator {
  name: string;
  street: string;
  postalCode: string;
  city: string;
  /** ISO 3166 country code, shown in the reader's language. */
  country: string;
  email: string;
  /** Empty when not given. */
  phone: string;
}

export const operatorVariables: Readonly<Record<keyof Operator, string>> = {
  name: "OPERATOR_NAME",
  street: "OPERATOR_STREET",
  postalCode: "OPERATOR_POSTAL_CODE",
  city: "OPERATOR_CITY",
  country: "OPERATOR_COUNTRY",
  email: "OPERATOR_EMAIL",
  phone: "OPERATOR_PHONE",
};

export const optionalOperatorFields: Readonly<Partial<Record<keyof Operator, string>>> = {
  country: "DE",
  phone: "",
};
