import { scoutMatch } from "$lib/server/db/index.js";
import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
    let teamKey = 1540;
    let alliance = "red";
    return { teamKey, alliance }
} 

export const actions = {
    scoutMatch: async({request}) => {
        const data = JSON.parse((await request.formData()).get("data") as string)
        scoutMatch(data)
        redirect(303, './')
    }
}