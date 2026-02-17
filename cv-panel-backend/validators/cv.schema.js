const { z } = require("zod");

const cvSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  title: z.string().min(2),
});

module.exports = {
  cvSchema,
};