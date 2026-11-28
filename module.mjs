// @ts-check
import { appRoot } from "@prisma/composer";
import astroshipService from "./service.mjs";

export default appRoot("astroship", ({ provision }) => {
  provision(astroshipService);
});
