import { test,expect } from "@playwright/test";
import { RadioPage } from "../models/RadioPage";

test ('User can select any one radio option', async ({page}) => {
   const radioPage = new RadioPage(page)
}) 
