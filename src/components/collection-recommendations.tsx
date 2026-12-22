import {loadCollectionSelections} from "@/lib/server/collection-selections";
import {CollectionPicker} from "./collection-picker";
export async function CollectionRecommendations(){return <CollectionPicker data={await loadCollectionSelections()}/>;}
