import { PersonalSchema } from "./Personal.schema";

export function mapPersonal(data: PersonalSchema) {
  return {
    name: data.fullName,
    title: data.title,
    contact: {
      email: data.email,
      phone: data.phone,
      location: data.location,
    },
  };
}