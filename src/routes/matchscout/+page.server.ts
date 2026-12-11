import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
    let teamKey = 1540;
    let alliance = "red";
    return { teamKey, alliance }
}