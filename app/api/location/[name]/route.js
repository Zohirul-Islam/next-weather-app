import { getLocationByName } from "../location-util";

export async function GET(request,context) {
    const params = await context.params;
    const { name } = params;
    const locationByName = getLocationByName(name);
    return Response.json(locationByName)
    
}